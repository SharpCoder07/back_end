import CompanyType from "../models/company.type";
import { BaseRepository } from "./base.repository";
import { log } from "../config/logger.config";
import { Op } from "sequelize";
import { CompanyTypeFields, LIMIT, OFFSET, SORT_BY, SORT_ORDER } from "../utils/enum.data";
import { applyFilters } from "../utils/filters.helper";

export class CompanyTypeRepository extends BaseRepository<CompanyType> {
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
                           applyFilters(filters, whereClause, CompanyTypeFields);
                       }
       
                   const totalRecords = await CompanyType.count();
                   const filteredRecords = await CompanyType.count({ where: whereClause });
                   const totalPages = Math.ceil(filteredRecords / limit);
                   const currentPage = offset / limit + 1;
       
                   const companytypes = await CompanyType.findAll({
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
                       companytypes
                   };
       
               } catch (error: Error | any) {
                   log.error("Error in fetching companytypes", error);
                   throw new Error(error.message || "Error in fetching company types");
               }
           }
    public async show(id: string): Promise<CompanyType | null> {
        try {
            return await CompanyType.findByPk(id);
        } catch (error: any) {
            log.error(`Error fetching companyType with id ${id}:`, error);
            throw new Error(error);
        }
    }
    public async create(data: any, transaction?: any): Promise<CompanyType> {
        try {
            return await CompanyType.create(data, { transaction });
        } catch (error: any) {
            log.error("Error creating companyType:", error);
            throw new Error(error);
        }
    }
    public async update(id: string, data: any): Promise<CompanyType | any> {
        try {
            const companyType = await CompanyType.findByPk(id);
            if (!companyType) {
                return false;
            }
            await companyType.update(data);
            return this.show(id);
        } catch (error: any) {
            log.error(`Error updating companyType with id ${id}:`, error);
            throw new Error(error);
        }
    }
    public async delete(id: string): Promise<CompanyType | any> {
        try {
            const companyType = await CompanyType.findByPk(id);
            if (companyType) {
                await companyType.destroy();
                return companyType;
            }
            return false;
        } catch (error: any) {
            log.error(`Error deleting companyType with id ${id}:`, error);
            throw new Error(error);
        }
    }

    public async companyTypeList(): Promise<CompanyType[]> {
                try {
                    const result = await CompanyType.findAll({
                        attributes: ['id', 'name'],
                    });
                    return result;
                } catch (error: Error | any) {
                    log.error("Error in fetching company types", error);
                    throw new Error(error.message);
                }
            }

}