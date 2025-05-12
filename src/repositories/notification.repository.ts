import Notification from "../models/notification";
import { BaseRepository } from "./base.repository";
import { log } from "../config/logger.config";
import User from "../models/user";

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
            // const data = [
            //     {
            //         id: 1,
            //         title: "Lead Assigned",
            //         message: "Vivek assigned you a new lead.",
            //         avatar: "/assets/img/avatars/profiles/avatar-1.jpg",
            //         createdAt: "2025-05-12T09:30:00Z"
            //     },
            //     {
            //         id: 2,
            //         title: "Meeting Reminder",
            //         message: "Client meeting scheduled at 3 PM.",
            //         avatar: "/assets/img/avatars/profiles/avatar-2.jpg",
            //         createdAt: "2025-05-12T08:00:00Z"
            //     },
            //     {
            //         id: 3,
            //         title: "Document Uploaded",
            //         message: "A new proposal has been uploaded to your project.",
            //         avatar: "/assets/img/avatars/profiles/avatar-3.jpg",
            //         createdAt: "2025-05-11T17:45:00Z"
            //     },
            //     {
            //         id: 4,
            //         title: "Comment Added",
            //         message: "Ramesh commented on your task.",
            //         avatar: "/assets/img/avatars/profiles/avatar-4.jpg",
            //         createdAt: "2025-05-11T15:10:00Z"
            //     }
            // ]

            // return data;
            return await Notification.findAll({ where: { user_id: id } });
        } catch (error: any) {
            log.error("Error in NotificationService getByUserId method", error);
            throw new Error(error.message);
        }
    }

    public async create(data: any): Promise<any> {
        try {
            data.triggered_by = data.user.id;
            const result = await Notification.create(data);
             return this.show(result.id);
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