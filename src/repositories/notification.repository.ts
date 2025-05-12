import Notification from "../models/notification";
import { BaseRepository } from "./base.repository";
import { log } from "../config/logger.config";

export class NotificationRepository extends BaseRepository<Notification> {
    
    public async getAll(attributes: any): Promise<Notification[] | any> {
        try {
            return attributes;
            const notifications = await this.findAll(attributes);
            return notifications;
        } catch (error: any) {
            log.error("Error in get all method of notifications service", error);
            throw new Error(error);
        }
    }

    public async show(id: number): Promise<Notification | any> {
        try {
            return await Notification.findByPk(id);
        } catch (error: any) {
            log.error("Error in NotificationService show method", error);
            throw new Error(error.message);
        }
    }

    public async getByUserId(id: number): Promise<Notification | any> {
        try {
            return await Notification.findAll({ where: { user_id: id } });
        } catch (error: any) {
            log.error("Error in NotificationService getByUserId method", error);
            throw new Error(error.message);
        }
    }

    public async create(data: any): Promise<any> {
        try {
            return await Notification.create(data);
        } catch (error: any) {
            log.error("Error in NotificationService create method", error);
            throw new Error(error.message);
        }
    }

    public async delete(id: number): Promise<Notification | any> {
        try {
            return Notification.destroy({ where: { id: id } });
        } catch (error: any) {
            log.error('Error in NotificationRepository delete method', error);
            throw new Error(error);
        }
    }
}