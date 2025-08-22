import { CustomCategoryRepository } from "../repositories/custom.category.repository";
import { log } from "../config/logger.config";
import { ACTION } from "../utils/enum.data";
import CustomerCategory from "../models/custom.category";
import { SystemLogsService } from "./system.logs.services";
import { BaseService } from "./base.service";

export class CustomCategoryService {
    public customCategoryRepository: CustomCategoryRepository
    public logsService: SystemLogsService
    public module = "customer_category";
    constructor() {
        this.customCategoryRepository = new CustomCategoryRepository();
        this.logsService = new SystemLogsService();

    }

    public async getAll(attributes?: any): Promise<CustomerCategory[] | any> {
        try {
            return await this.customCategoryRepository.getAll(attributes);
        } catch (error: any) {
            log.error("Error fetching customer categories:", error);
            throw new Error(error);
        }
    }

    public async show(id: number): Promise<CustomerCategory> {
        try {
            return await this.customCategoryRepository.show(id);
        } catch (error: any) {
            log.error("Error in fetching customer category:", error);
            throw new Error(error);
        }
    }

    public async create(data: any) {
        try {
            const result = await this.customCategoryRepository.create(data);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.data.user.id,
                    type: this.module,
                    type_id: result.id,
                    action: ACTION.CREATE,
                    data: data.data || {},
                    ip_address: data?.data?.ipAddress,
                    user_agent: data?.data?.userAgent,
                    message: 'Customer category created successfully'
                }
                await this.logsService.create(logData);
            }
            return result;
        } catch (error: any) {
            log.error("Error in creating customer category:", error);
            throw new Error(error);
        }
    }

    public async update(id: number, data: any) {
        try {
            const result = await this.customCategoryRepository.update(id, data);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data?.data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.UPDATE,
                    data: data.data || {},
                    ip_address: data?.data?.ipAddress,
                    user_agent: data?.data?.userAgent,
                    message: 'Customer category updated successfully'
                }
                await this.logsService.create(logData);
            }
            return result;
        } catch (error: any) {
            log.error("Error in updating customer category:", error);
            throw new Error(error);
        }
    }

    public async delete(id: number, data: any) {
        try {
            const result = await this.customCategoryRepository.delete(id);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id || "",
                    type: this.module,
                    type_id: id,
                    action: ACTION.DELETE,
                    data: result || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Customer category deleted successfully'
                }
                await this.logsService.create(logData);
            }
            return result;
        } catch (error: any) {
            log.error("Error in deleting customer category:", error);
            throw new Error(error);
        }
    }

    public async list (attributes: any) {
        try {
            return await this.customCategoryRepository.list(attributes);
        } catch (error:any) {
            log.error("Error in fetch list customer category:", error);
            throw new Error(error);
        }
    }

    public async getListByField (searchTerm: string, fieldName: string) {
        try {
            const model = CustomerCategory;
            return await BaseService.getListByField(model, searchTerm, fieldName);
        } catch (error: any) {
            log.error("Error in fetch list customer category:", error);
            throw new Error(error);
        }
    }
}