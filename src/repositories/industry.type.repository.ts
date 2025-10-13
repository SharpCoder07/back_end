import IndustryType from "../models/industry.type";
import { BaseRepository } from "./base.repository";
import { log } from "../config/logger.config";
import { Op } from "sequelize";
import { IndustryTypeFields, LIMIT, OFFSET, SORT_BY, SORT_ORDER } from "../utils/enum.data";
import { applyFilters } from "../utils/filters.helper";
export class IndustryTypeRepository extends BaseRepository<IndustryType> {
    constructor() {
        super();
    }
    
     public async getAll(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any): Promise<any> {
            try {
    
                const whereClause = search
                    ? {
                        [Op.or]: [
                            { name: { [Op.like]: `%${search}%` } },
                            { status: { [Op.like]: `%${search}%` } },
                        ],
                    } : {};
                    if(filters) {
                        applyFilters(filters, whereClause, IndustryTypeFields);
                    }
    
                const totalRecords = await IndustryType.count();
                const filteredRecords = await IndustryType.count({ where: whereClause });
                const totalPages = Math.ceil(filteredRecords / limit);
                const currentPage = offset / limit + 1;
    
                const industrytypes = await IndustryType.findAll({
                    where: whereClause,
                    order: [[ sortBy|| SORT_BY, sortOrder || SORT_ORDER]],
                    limit: limit || LIMIT,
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
                    industrytypes
                };
    
            } catch (error: Error | any) {
                log.error("Error in fetching industrytypes", error);
                throw new Error(error.message || "Error in fetching industrytypes");
            }
        }

    public async show(id: string): Promise<IndustryType | null> {
        try {
            return await IndustryType.findByPk(id);
        } catch (error: any) {
            log.error(`Error fetching industryType with id ${id}:`, error);
            throw new Error(error);
        }
    }
    public async create(data: any, transaction?: any): Promise<IndustryType> {
        try {
            return await IndustryType.create(data, { transaction });
        } catch (error: any) {
            log.error("Error creating industryType:", error);
            throw new Error(error);
        }
    }
    public async update(id: string, data: any): Promise<IndustryType | any> {
        try {
            const industryType = await IndustryType.findByPk(id);
            if (!industryType) {
                return false;
            }
            await industryType.update(data);
            return this.show(id);
        } catch (error: any) {
            log.error(`Error updating industryType with id ${id}:`, error);
            throw new Error(error);
        }
    }
    public async delete(id: string): Promise<IndustryType | any> {
        try {
            const industryType = await IndustryType.findByPk(id);
            if (industryType) {
                await industryType.destroy();
                return industryType;
            }
            return false;
        } catch (error: any) {
            log.error(`Error deleting industryType with id ${id}:`, error);
            throw new Error(error);
        }
    }

    public async industryList(): Promise<IndustryType[]> {
            try {
                const result = await IndustryType.findAll({
                    attributes: ['id', 'name'],
                });
                return result;
            } catch (error: Error | any) {
                log.error("Error in fetching industry types", error);
                throw new Error(error.message);
            }
        }

}