import { SubscriptionRepository } from "../repositories/subscription.repository";
import { SystemLogsService } from "./system.logs.services";
import { ACTION } from "../utils/enum.data";
import { log } from "../config/logger.config";

const logsService = new SystemLogsService();

export class SubscriptionService {
    protected module = 'subscriptions'
    protected subscriptionRepository: SubscriptionRepository
    constructor() {
        this.subscriptionRepository = new SubscriptionRepository()
    };

    public async index(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) {
        try {
            return await this.subscriptionRepository.index(search, limit, offset, sortBy, sortOrder, filters);
        } catch (error: any) {
            log.error("Error in SubscriptionService index method", error);
            throw new Error(error.message);
        }
    }
    public async create(data: any) {
        try {
            const result = await this.subscriptionRepository.create(data);
            const logData = {
                action: ACTION.CREATE,
                data: data || {},
                type: this.module,
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                type_id: result.id,
                actioned_by: data.user.id,
                message: 'Subscription created successfully',
            }
            if (result) {
                await logsService.create(logData);
            }
            return result
        } catch (error: any) {
            log.error("Error in SubscriptionService create method", error);
            throw new Error(error.message);
        }
    }
    public async update(id: number, data: any) {
        try {
            const result = await this.subscriptionRepository.update(id, data);
            const logData = {
                type: this.module,
                action: ACTION.UPDATE,
                data: result || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                actioned_by: data.user.id,
                type_id: id,
                message: 'Subscription updated successfully',
            }
            if (result) {
                await logsService.create(logData);
            }
            return result
        } catch (error:any) {
           log.error("Error in SubscriptionService update method", error);
           throw new Error(error.message);
        }
    }
    public async show(id: number) {
        try {
            return await this.subscriptionRepository.show(id);
        } catch (error:any) {
            log.error("Error in SubscriptionService show method", error);
            throw new Error(error.message);
        }
    }
    public async delete(id: number, data:any) {
        try {
            const result = await this.subscriptionRepository.delete(id);
            const logData = {
                type: this.module,
                action: ACTION.DELETE,
                data: result || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                actioned_by: data.user.id,
                type_id: id,
                message: 'Subscription deleted successfully',
            }
            if (result) {
                await logsService.create(logData);
            }
            return result
        } catch (error:any) {
            log.error("Error in SubscriptionService delete method", error);
            throw new Error(error.message);
        }
    }
    public async subscriptionByCustomer(id: number) {
        try {
            return await this.subscriptionRepository.subscriptionByCustomer(id);
        } catch (error:any) {
            log.error("Error in SubscriptionService subscriptionByCustomer method", error);
            throw new Error(error.message);
        }
    }
}