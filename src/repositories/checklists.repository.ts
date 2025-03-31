import { BaseRepository } from "../repositories/base.repository";
import CheckList  from "../models/checklist";
import Group from "../models/group";
import { log } from "../config/logger.config";
import { Op } from "sequelize";
import { LIMIT, OFFSET, SORT_BY, SORT_ORDER } from "../utils/enum.data";
import { applyFilters } from "../utils/filters.helper";

export default class CheckListRepository extends BaseRepository<CheckList> {
    public async index(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any): Promise<any> {
        try {

            const whereClause = search
                ? {
                    [Op.or]: [
                        { label: { [Op.like]: `%${search}%` } },
                        { name: { [Op.like]: `%${search}%` } },
                        { description: { [Op.like]: `%${search}%` } },
                        { '$group.name$': { [Op.like]: `%${search}%` } },

                    ],
                } : {};
                if(filters) {
                    const allowedFilters = ['name', 'label'];
                    applyFilters(filters, whereClause, allowedFilters);
                }

            const totalRecords = await CheckList.count();
            const filteredRecords = await CheckList.count({ where: whereClause });
            const totalPages = Math.ceil(filteredRecords / limit);
            const currentPage = offset / limit + 1;

            const checklists = await CheckList.findAll({
                where: whereClause,
                order: [[ sortBy|| SORT_BY, sortOrder || SORT_ORDER]],
                limit: limit || LIMIT,
                offset: offset || OFFSET,
                include: [
                    {
                        model: Group,
                        as: 'group',
                        attributes: ['id', 'name']
                    }
                ]
            });

            return {
                totalRecords,
                filteredRecords,
                totalPages,
                currentPage,
                perPage: limit,
                hasNextPage: currentPage < totalPages,
                hasPrevPage: currentPage > 1,
                checklists,
            };

        } catch (error: Error | any) {
            log.error("Error in fetching checklists", error);
            throw new Error("Error in fetching checklists");
        }
    }
    public async show(id: number): Promise<CheckList | any> {
        try {
            const result = await CheckList.findByPk(id, {
                include: [
                    {
                        model: Group,
                        as: 'group',
                        attributes: ['id', 'name']
                    }
                ]
        });
           return result;
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async create(data: any): Promise<CheckList | any> {
        try {
           const result = await CheckList.create(data);
           if (!result) {
               return false;
           }
           return result;
        } catch (error: Error | any) {  
            throw new Error(error.message);
        }
    }
    public async update(id: number, data: any): Promise<CheckList | any> {
        try {
           const result = await CheckList.findByPk(id);
           if (!result) {
               return false;
           }
           return await CheckList.update(data, { where: { id: id } });
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
    public async delete(id: number): Promise<CheckList | any> {
        try {
           const result = await CheckList.findByPk(id);
           if(!result) {
               return false;
           }
           return await CheckList.destroy({ where: { id: id } });
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
}