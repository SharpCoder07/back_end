import Source from "../models/source";
import { BaseRepository } from "./base.repository";
import { log } from "../config/logger.config";
import { Op } from "sequelize";
import { SourceFields, LIMIT, OFFSET, SORT_BY, SORT_ORDER } from "../utils/enum.data";
import { applyFilters } from "../utils/filters.helper";

export class SourceRepository extends BaseRepository<Source> {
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
                           applyFilters(filters, whereClause, SourceFields);
                       }
       
                   const totalRecords = await Source.count();
                   const filteredRecords = await Source.count({ where: whereClause });
                   const totalPages = Math.ceil(filteredRecords / limit);
                   const currentPage = offset / limit + 1;
       
                   const sourcedata = await Source.findAll({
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
                       sourcedata
                   };
       
               } catch (error: Error | any) {
                   log.error("Error in fetching sourcedata", error);
                   throw new Error(error.message || "Error in fetching source");
               }
           }
    public async show(id: string): Promise<Source | null> {
        try {
            return await Source.findByPk(id);
        } catch (error: any) {
            log.error(`Error fetching source with id ${id}:`, error);
            throw new Error(error);
        }
    }
    public async create(data: any, transaction?: any): Promise<Source> {
        try {
            return await Source.create(data, { transaction });
        } catch (error: any) {
            log.error("Error creating source:", error);
            throw new Error(error);
        }
    }
    public async update(id: string, data: any): Promise<Source | any> {
        try {
            const source = await Source.findByPk(id);
            if (!source) {
                return false;
            }
            await source.update(data);
            return this.show(id);
        } catch (error: any) {
            log.error(`Error updating source with id ${id}:`, error);
            throw new Error(error);
        }
    }
    public async delete(id: string): Promise<Source | any> {
        try {
            const source = await Source.findByPk(id);
            if (source) {
                await source.destroy();
                return source;
            }
            return false;
        } catch (error: any) {
            log.error(`Error deleting source with id ${id}:`, error);
            throw new Error(error);
        }
    }

    public async sourceList(): Promise<Source[]> {
                try {
                    const result = await Source.findAll({
                        attributes: ['id', 'name'],
                    });
                    return result;
                } catch (error: Error | any) {
                    log.error("Error in fetching source", error);
                    throw new Error(error.message);
                }
            }

}