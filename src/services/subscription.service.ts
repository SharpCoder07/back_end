import { SubscriptionRepository } from "../repositories/subscription.repository";
import { SystemLogsService } from "./system.logs.services";
import { ACTION } from "../utils/enum.data";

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
        } catch (error) {
            return error
        }
    }
    public async create(data: any, ipAddress: string, userAgent: string, userId: number) {
        try {
            const result = await this.subscriptionRepository.create(data);
            const logData = {
                action: ACTION.CREATE,
                data: data || {},
                type: this.module,
                ip_address: ipAddress,
                user_agent: userAgent,
                type_id: result.id,
                actioned_by: userId,
                message: 'Subscription created successfully',
            }
            if (result) {
                await logsService.create(logData);
            }
            return result
        } catch (error) {
            return error
        }
    }
    public async update(id: number, data: any, ipAddress: string, userAgent: string, userId: number) {
        try {
            const result = await this.subscriptionRepository.update(id, data);
            const logData = {
                type: this.module,
                action: ACTION.UPDATE,
                data: result || {},
                ip_address: ipAddress,
                user_agent: userAgent,
                actioned_by: userId,
                type_id: id,
                message: 'Subscription updated successfully',
            }
            if (result) {
                await logsService.create(logData);
            }
            return result
        } catch (error) {
            return error
        }
    }
    public async show(id: number) {
        try {
            return await this.subscriptionRepository.show(id);
        } catch (error) {
            return error
        }
    }
    public async delete(id: number, ipAddress: string, userAgent: string, userId: number) {
        try {
            const result = await this.subscriptionRepository.delete(id);
            const logData = {
                type: this.module,
                action: ACTION.DELETE,
                data: result || {},
                ip_address: ipAddress,
                user_agent: userAgent,
                actioned_by: userId,
                type_id: id,
                message: 'Subscription deleted successfully',
            }
            if (result) {
                await logsService.create(logData);
            }
            return result
        } catch (error) {
            return error
        }
    }
}