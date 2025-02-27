import Group from "../models/group";
import { BaseRepository } from "./base/base.repository";
import { log } from "../config/logger.config";
import { Op } from "sequelize";
import CheckList from "../models/checklist";
import { LIMIT, OFFSET } from '../utils/enum.data';

export default class GroupRepository extends BaseRepository<Group> {
    public async findAll(search: string, limit: number, offset: number, sortBy: string = 'id', sortOrder: string = 'ASC', checklist:boolean): Promise<any> {
        try {
            if (!checklist) {
                const order: [string, string][] = [[sortBy, sortOrder.toUpperCase() || 'ASC']];

            const whereClause = search
                ? {
                    [Op.or]: [
                        { label: { [Op.like]: `%${search}%` } },
                        { name: { [Op.like]: `%${search}%` } },
                        { description: { [Op.like]: `%${search}%` } },
                    ],
                }
                : {};

            const totalRecords = await Group.count();
            const filteredRecords = await Group.count({ where: whereClause });

            const groups = await Group.findAll({
                where: whereClause,
                order,
                limit: limit|| LIMIT,
                offset: offset || OFFSET,
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] },
            });

            return {
                totalRecords,
                filteredRecords,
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