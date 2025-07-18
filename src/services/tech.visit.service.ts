import { TechVisitRepository } from "../repositories/tech.visit.repository";
import { log } from "../config/logger.config";
import { ACTION } from "../utils/enum.data";
import { SystemLogsService } from "./system.logs.services";

export class TechVisitService {
    private techVisitRepository: TechVisitRepository
    private systemLogsService: SystemLogsService
    private module = 'tech_visit'
    constructor() {
        this.systemLogsService = new SystemLogsService();
        this.techVisitRepository = new TechVisitRepository();
    }

    public getAll = async (params: any) => {
        try {
            return await this.techVisitRepository.getAll(params);
        } catch (error: any) {
            log.error("Error in SubscriptionTicketService getAll method", error);
            throw new Error(error.message);
        }
    }
    public get = async (id: number) => {
        try {
            return await this.techVisitRepository.get(id);
        } catch (error: any) {
            log.error("Error in SubscriptionTicketService get method", error);
            throw new Error(error.message);
        }
    }

    public create = async (data: any) => {
        try {
            const result = await this.techVisitRepository.create(data);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: result.id,
                    action: ACTION.CREATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Tech visit created successfully'
                }
                await this.systemLogsService.create(logData);
            }
            return result;
        } catch (error: any) {
            log.error("Error in SubscriptionTicketService create method", error);
            throw new Error(error.message);
        }
    }

    public update = async (id: number, data: any) => {
        try {
            const result = await this.techVisitRepository.update(id, data);
            const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: id,
                action: ACTION.UPDATE,
                data: data || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: 'Tech visit updated successfully'
            }
            await this.systemLogsService.create(logData);
            return result;
        } catch (error: any) {
            log.error("Error in SubscriptionTicketService update method", error);
            throw new Error(error.message);
        }
    }

    public delete = async (id: number) => {
        try {
            return await this.techVisitRepository.delete(id);
        } catch (error: any) {
            log.error("Error in SubscriptionTicketService delete method", error);
            throw new Error(error.message);
        }
    }

    public getByCustomerId = async (customerId: number, params: any) => {
        try {
            return await this.techVisitRepository.getByCustomerId(customerId, params);
        } catch (error: any) {
            log.error("Error in SubscriptionTicketService getByCustomerId method", error);
            throw new Error(error.message);
        }
    }

    public approval = async (id: number, data: any) => {
        try {
            const result = await this.techVisitRepository.approval(id, data);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: data.is_approved ? ACTION.APPROVE : ACTION.REJECT,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Tech visit approved successfully'
                }
                await this.systemLogsService.create(logData);
            }
            return result;
        } catch (error: any) {
            log.error("Error in SubscriptionTicketService approval method", error);
            throw new Error(error.message);
        }
    }
}