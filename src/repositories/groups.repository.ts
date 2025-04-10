import Group from "../models/group";
import { BaseRepository } from "./base/base.repository";
import { log } from "../config/logger.config";
import { Op } from "sequelize";
import CheckList from "../models/checklist";
import { GroupAllowedFields, LIMIT, OFFSET, SORT_BY, SORT_ORDER } from '../utils/enum.data';
import { applyFilters } from "../utils/filters.helper";

export default class GroupRepository extends BaseRepository<Group> {
    public async findAll(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, checklist:boolean, filters: any): Promise<any> {
        try {
            if (!checklist) {
            const whereClause = search
                ? {
                    [Op.or]: [
                        { label: { [Op.like]: `%${search}%` } },
                        { name: { [Op.like]: `%${search}%` } },
                        { status: { [Op.like]: `%${search}%` } },
                        { description: { [Op.like]: `%${search}%` } },
                    ],
                }
                : {};
            if (filters) {
                applyFilters(filters, whereClause, GroupAllowedFields);
            }

            const totalRecords = await Group.count();
            const filteredRecords = await Group.count({ where: whereClause });
            const totalPages = Math.ceil(filteredRecords / limit);
            const currentPage = offset / limit + 1;
            const groups = await Group.findAll({
                where: whereClause,
                order:[[sortBy || SORT_BY, sortOrder || SORT_ORDER]],
                limit: limit|| LIMIT,
                offset: offset || OFFSET,
            });

            return {
                totalRecords,
                filteredRecords,
                totalPages,
                currentPage,
                perPage: limit,
                hasNextPage: currentPage < totalPages,
                hasPrevPage: currentPage > 1,
                groups,
            };
            } else {
                return await this.getGroupsWithChecklists();
            }

        } catch (error: Error | any) {
            log.error("Error in fetching system logs", error.message);
            throw new Error("Error in fetching system logs");
        }
    }
    public async show(id: number): Promise<Group | any> {
        try {
            const result = await Group.findByPk(id);
            if (!result) {
                return false;
            }
            return result;
        } catch (error: any) {
            throw new Error(error.message);
        }
    }
    public async create(data: any): Promise<Group> {
        try {
            return await Group.create(data);
        } catch (error: any) {
            log.error("Error in creating group", error);
            throw new Error(error.message);
        }
    }
    public async update(id: number, data: any): Promise<Group | any> {
        try {
            const result = await Group.findByPk(id);
            if (!result) {
                return false;
            }
            return await Group.update(data, { where: { id: id } });
        } catch (error: any) {
            log.error("Error in updating group", error);
            throw new Error(error.message);
        }
    }

    public async delete(id: number): Promise<Group | any> {
        try {
            const result = await Group.findByPk(id);
            if (!result) {
                return false;
            }
            return await Group.destroy({ where: { id: id } });
        } catch (error: any) {
            log.error("Error in deleting group", error);
            throw new Error(error.message);
        }
    }
    public async getGroupsWithChecklists() {
        try {
            return await Group.findAll({
                attributes: ['id', 'name'],
                include: [{ model: CheckList, as: 'checklists', attributes: ['id', 'name'] }],
            });
        } catch (error: any) {
            log.error("Error in fetching group with checklists", error);
            throw new Error(error.message);
        }
    }

    public async groupList(): Promise< Group[] | any > {
        try {
            return await Group.findAll({
                where: { status: 'active' },
                attributes: ['id', 'name'],
            });
        } catch (error: any) {
            log.error("Error in fetching group list", error);
            throw new Error(error.message);
        }
    }
}