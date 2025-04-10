import Feedback from "../models/feedback";
import { BaseRepository } from "./base.repository";
import { log } from "../config/logger.config";
import Employee from "../models/employee";
import Product from "../models/product";
import Customer from "../models/customer";
import { FeedbackAllowedFields, LIMIT, OFFSET, SORT_BY, SORT_ORDER } from "../utils/enum.data";
import FeedbackLink from "../models/feedback.link";
import { Op } from "sequelize";
import { applyFilters } from "../utils/filters.helper";

export class FeedbackRepository extends BaseRepository<Feedback> {
    public async getAll(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, page: number, filters: any): Promise<Feedback[] | Error | any> {
        try {
            const newLimit = limit > 0 ? limit : LIMIT;
            const newPage = page > 0 ? page : 1;
            const newOffset = (newPage - 1) * newLimit;
            const totalRecords = await Feedback.count();
            const totalPages = Math.ceil(totalRecords / newLimit);
            const currentPage = newPage;
            let whereClause: any = {};
            if (search) {
                whereClause = {
                    [Op.or]: [
                        { feedback: { [Op.like]: `%${search}%` } },
                        { rating: { [Op.like]: `%${search}%` } },
                        { product_id: { [Op.like]: `%${search}%` } },
                        { employee_id: { [Op.like]: `%${search}%` } },
                    ],
                };
            }
            if (filters) {
                applyFilters(filters, whereClause, FeedbackAllowedFields);
            }
            const feedbacks = await Feedback.findAll({
                where: whereClause,
                include: [
                    {
                        model: Employee,
                        as: 'employee',
                        attributes: ['id', 'first_name', 'last_name', 'email'],
                        include: [
                            {
                                model: Customer,
                                as: 'customer',
                                attributes: ['id', 'company'],
                            },
                        ],
                    },
                    {
                        model: Product,
                        as: 'product',
                        attributes: ['id', 'name'],
                    },
                ],
                order: [[sortBy || SORT_BY, sortOrder || SORT_ORDER]],
                limit: newLimit,
                offset: newOffset,
            });

            return {
                feedbacks,
                meta: {
                    totalRecords,
                    totalPages,
                    currentPage,
                },
            };
        } catch (error: any) {
            log.error('Error in FeedbackRepository getAll method', error);
            throw new Error(error);
        }
    }

    public get = async (id: number): Promise<Feedback | Error | any> => {
        try {
            const result = await Feedback.findByPk(id, {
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
                    },
                    {
                        model: FeedbackLink,
                        as: 'feedbackLink',
                        attributes: ['id', 'link']
                    }
                ]
            });
            if (!result) {
                return false;
            }
            return result;
        } catch (error: any) {
            log.error('Error in FeedbackRepository get method', error);
            throw new Error(error);
        }
    }

    public async create(data: any): Promise<Feedback | Error | any> {
        try {
            const result =  await Feedback.create(data);
            if (!result) {
                return false;
            }
            if (result?.feedback_link_id) {
                await FeedbackLink.update(
                    { status: 'inactive' },
                    { where: { id: result.feedback_link_id } }
                );
            }
            return this.get(result.id);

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