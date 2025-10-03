import CompanyType from "../models/company.type";
import { BaseRepository } from "./base.repository";
import { log } from "../config/logger.config";

export class CompanyTypeRepository extends BaseRepository<CompanyType> {
    constructor() {
        super();
    }
    public async getAll(attributes?: any[]): Promise<CompanyType[]> {
        try {
            return await CompanyType.findAll({ attributes });
        } catch (error: any) {
            log.error("Error fetching companyTypes:", error);
            throw new Error(error);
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

}