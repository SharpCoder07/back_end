import { PlansRepository } from "../repositories/plans.repository";
import { SystemLogsService } from "./system.logs.services";
import { ACTION } from "../utils/enum.data";
import { log } from "../config/logger.config";
import { BaseService } from "./base.service";
import Plan from "../models/plan";

const logsService = new SystemLogsService();

export class PlansService {
    protected module = 'plan'
    protected plansRepository: PlansRepository;
    constructor() {
        this.plansRepository = new PlansRepository();
    }
    public async index(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) {
        try {
            return await this.plansRepository.findAll(search, limit, offset, sortBy, sortOrder, filters);
        } catch (error: Error | any) {
            log.error("Error in PlansService index method", error);
            throw error;
        }
    }
    public async show(id: number | string) {
        try {
            return await this.plansRepository.show(id);
        } catch (error: Error | any) {
            log.error("Error in PlansService show method", error);
            throw error;
        }
    }
    public async create(data: any) {
        try {
            const result = await this.plansRepository.create(data);
            const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: result.id,
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                action: ACTION.CREATE,
                data: data || {},
                message: 'Plan created successfully'
            }
            await logsService.create(logData);
            return result;
        } catch (error: Error | any) {
            log.error("Error in PlansService create method", error);
            throw error;
        }
    }
    public async update(id: number, data: any) {
        try {
            const result = await this.plansRepository.update(id, data);
            const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: id,
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                action: ACTION.UPDATE,
                data: data || {},
                message: 'Plan updated successfully'
            }
            await logsService.create(logData);
            return result;
        } catch (error: Error | any) {
            log.error("Error in PlansService update method", error);
            throw error;
        }
    }
    public async destroy(id: number, data: any) {
        try {
            const result = await this.plansRepository.destroy(id);
            const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: id,
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                action: ACTION.DELETE,
                data: result || {},
                message: 'Plan deleted successfully'
            }
            await logsService.create(logData);
            return result;
        } catch (error: Error | any) {
            log.error("Error in PlansService destroy method", error);
            throw error;
        }
    }
    public async getListByField(searchTerm: string, nameField: string) {
        try {
            const model = Plan;
            return await BaseService.getListByField(model, searchTerm, nameField);
        } catch (error: Error | any) {
            log.error("Error in PlansService getListByField method", error);
            throw error;
        }
    }
}