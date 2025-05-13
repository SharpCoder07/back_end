import { log } from "../config/logger.config";
import { SystemLogsService } from "./system.logs.services";
import { ACTION } from "../utils/enum.data";
import { NotificationRepository } from '../repositories/notification.repository';


export class NotificationService {
    private module = "notification";
    private notificationRepository: NotificationRepository
    private logsService: SystemLogsService;
    constructor() {
        this.notificationRepository = new NotificationRepository();
        this.logsService = new SystemLogsService();
    }
    public async getAll(attributes: any) {
        try {
            const notifications = await this.notificationRepository.getAll(attributes);
            return notifications;
        } catch (error: any) {
            log.error("Error in get all method of notifications service", error);
            throw new Error(error);
        }
    }

    public async show(id: number) {
        try {
            return await this.notificationRepository.show(id);
        } catch (error: any) {
            log.error("Error in NotificationService show method", error);
            throw new Error(error.message);
        }
    }

    public async getByUserId(id: number) {
        try {
            return await this.notificationRepository.getByUserId(id);
        } catch (error: any) {
            log.error("Error in NotificationService getByUserId method", error);
            throw new Error(error.message);
        }
    }

    public async create(data: any): Promise<any> {
        try {
            const result = await this.notificationRepository.create(data);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data?.actioned_by ?? data.user.id,
                    type: this.module,
                    type_id: result?.dataValues?.id ?? result?.id ?? null,
                    action: ACTION.CREATE,
                    data: result || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Notification created successfully.'
                }
                await this.logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in NotificationService create method", error);
            throw new Error(error.message);
        }
    }

    public async delete(id: number, data: any) {
        try {
            const result = await this.notificationRepository.delete(id);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data?.user?.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.DELETE,
                    data: result || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Notification deleted successfully'
                }
                await this.logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in NotificationService delete method", error);
            throw new Error(error.message);
        }
    }

    public async markAsRead(id: number, data: any) {
        try {
            const result = await this.notificationRepository.markAsRead(id);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.UPDATE,
                    data: result || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Notification marked as read successfully'
                }
                await this.logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in NotificationService markAsRead method", error);
            throw new Error(error.message);
        }
    }
}