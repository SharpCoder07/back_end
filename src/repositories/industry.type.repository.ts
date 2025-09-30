import IndustryType from "../models/industry.type";
import { BaseRepository } from "./base.repository";
import { log } from "../config/logger.config";

export class IndustryTypeRepository extends BaseRepository<IndustryType> {
    constructor() {
        super();
    }
    public async getAll(attributes?: any[]): Promise<IndustryType[]> {
        try {
            return await IndustryType.findAll({ attributes });
        } catch (error: any) {
            log.error("Error fetching industryTypes:", error);
            throw new Error(error);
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

}