import Notification from "../models/notification";
import { BaseRepository } from "./base.repository";
import { log } from "../config/logger.config";
import User from "../models/user";
import { LIMIT, SORT_BY, SORT_ORDER } from "../utils/enum.data";

export class NotificationRepository extends BaseRepository<Notification> {

    public async getAll(attributes: any): Promise<Notification[] | any> {
        try {
            const notifications = await Notification.findAll({
                include: [
                    {
                        model: User,
                        as: 'user',
                        attributes: ['id', 'name']
                    },
                    {
                        model: User,
                        as: 'triggeredBy',
                        attributes: ['id', 'name']
                    }
                ]
            });
            return notifications;
        } catch (error: any) {
            log.error("Error in get all method of notifications service", error);
            throw new Error(error);
        }
    }

    public async show(id: number): Promise<Notification | any> {
        try {
            const result =  await Notification.findByPk(id, {
                include: [
                    {
                        model: User,
                        as: 'user',
                        attributes: ['id', 'name', 'avatar']
                    },
                    {
                        model: User,
                        as: 'triggeredBy',
                        attributes: ['id', 'name', 'avatar']
                    }
                ]
            });
            return result;
        } catch (error: any) {
            log.error("Error in NotificationService show method", error);
            throw new Error(error.message);
        }
    }

    public async getByUserId(id: number): Promise<Notification | any> {
        try {
            return await Notification.findAll({ where: { user_id: id },
                include: [
                    {
                        model: User,
                        as: 'user',
                        attributes: ['id', 'name', 'avatar']
                    },
                    {
                        model: User,
                        as: 'triggeredBy',
                        attributes: ['id', 'name', 'avatar']
                    }
                ],
                order: [[SORT_BY, SORT_ORDER]],
                limit: LIMIT
            });
        } catch (error: any) {
            log.error("Error in NotificationService getByUserId method", error);
            throw new Error(error.message);
        }
    }

    public async create(data: any): Promise<any> {
        try {
            const result = await Notification.create(data);
            if (!result) {
                return false;
            }
             return this.show(result?.dataValues?.id);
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

    public async markAsRead(id: number): Promise<Notification | any> {
        try {
            const response = await Notification.update({ is_read: true }, { where: { id: id } });
            return this.show(id);
        } catch (error: any) {
            log.error('Error in NotificationRepository markAsRead method', error);
            throw new Error(error);
        }
    }
}