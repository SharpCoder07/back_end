import Feedback from "../models/feedback";
import { BaseRepository } from "./base.repository";
import { log } from "../config/logger.config";
import Employee from "../models/employee";
import Product from "../models/product";
import Customer from "../models/customer";

export class FeedbackRepository extends BaseRepository<Feedback> {
    public getAll(): Promise<Feedback[] | Error | any> {
        try {
            return Feedback.findAll({
                include: [
                    {
                        model: Employee,
                        as: 'employee',
                        attributes: ['id', 'first_name', 'last_name', 'email'],
                        include: [
                            {
                                model: Customer,
                                as: 'customer',
                                attributes: ['id', 'company']
                            }
                        ]
                    },
                    {
                        model: Product,
                        as: 'product',
                        attributes: ['id', 'name']
                    }
                ],
                order: [['createdAt', 'DESC']]
            });
        } catch (error: any) {
            log.error('Error in FeedbackRepository getAll method', error);
            throw new Error(error);
        }
    }

    public get(id: number): Promise<Feedback | Error | any> {
        try {
            return Feedback.findByPk(id, {
                include: [
                    {
                        model: Employee,
                        as: 'employee',
                        attributes: ['id', 'first_name', 'last_name', 'email'],
                        include: [
                            {
                                model: Customer,
                                as: 'customer',
                                attributes: ['id', 'company']
                            }
                        ]
                    },
                    {
                        model: Product,
                        as: 'product',
                        attributes: ['id', 'name']
                    }
                ]
            });
        } catch (error: any) {
            log.error('Error in FeedbackRepository get method', error);
            throw new Error(error);
        }
    }

    public async create(data: any): Promise<Feedback | Error | any> {
        try {
            return await Feedback.create(data);
        } catch (error: any) {
            log.error('Error in FeedbackRepository create method', error);
            throw new Error(error);
        }
    }

    public async update(id: number, data: any): Promise<Feedback | Error | any> {
        try {
           const result = await Feedback.findByPk(id);
           if (!result) {
                throw new Error("Feedback not found");
           }
           await Feedback.update(data, { where: { id: id } });
           return this.get(id);
        } catch (error: any) {
            log.error('Error in FeedbackRepository update method', error);
            throw new Error(error);
        }
    }

    public delete(id: number): Promise<Feedback | Error | any> {
        try {
            return Feedback.destroy({ where: { id: id } });
        } catch (error: any) {
            log.error('Error in FeedbackRepository delete method', error);
            throw new Error(error);
        }
    }
}