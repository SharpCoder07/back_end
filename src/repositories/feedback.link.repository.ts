import { BaseRepository } from "./base.repository";
import FeedbackLink from "../models/feedback.link";
import { log } from "../config/logger.config";
import Customer from "../models/customer";
import Product from "../models/product";
import { LIMIT, OFFSET, SORT_BY, SORT_ORDER } from "../utils/enum.data";
import { Op } from "sequelize";
import { applyFilters } from "../utils/filters.helper";
import Employee from "../models/employee";
import { sendEmail } from "../email/send.email";


export class FeedbackLinkRepository extends BaseRepository<FeedbackLink> {

    public async index(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, page: number, filters: any): Promise<FeedbackLink[] | any> {
        try {
            const newLimit = limit > 0 ? limit : LIMIT;
            const newPage = page > 0 ? page : 1;
            const newOffset = (newPage - 1) * newLimit || offset || OFFSET;
            const totalRecords = await FeedbackLink.count();
            const totalPages = Math.ceil(totalRecords / newLimit);
            const currentPage = newPage;
            const whereClause: any = {};
            if (search) {
                whereClause[Op.or] = [
                    { link: { [Op.like]: `%${search}%` } },
                    { status: { [Op.like]: `%${search}%` } },
                    { type: { [Op.like]: `%${search}%` } },
                ];
            }
            if (filters) {
                applyFilters(filters, whereClause, ['link', 'status', 'type']);
            }
            const feedbackLinks = await FeedbackLink.findAll({
                where: whereClause,
                include: [
                    { model: Customer, as: 'customer', attributes: ['id', 'company'] },
                    { model: Product, as: 'product', attributes: ['id', 'name'] }
                ],
                order: [[sortBy || SORT_BY, sortOrder || SORT_ORDER]],
                limit: newLimit,
                offset: newOffset,
            });

            return {
                feedbackLinks,
                meta: {
                    totalRecords,
                    totalPages,
                    currentPage,
                },
            };
        } catch (error: any) {
            log.error("Error in FeedbackLinkRepository index method", error);
            throw new Error(error);
        }
    }

    public async show(id: number): Promise<FeedbackLink | any> {
        try {
            const result = await FeedbackLink.findByPk(id, {
                include: [{ model: Customer, as: 'customer', attributes: ['id', 'company'] },
                { model: Product, as: 'product', attributes: ['id', 'name'] }]
            });
            if (!result) {
                return false;
            }
            return result;
        } catch (error: any) {
            log.error("Error in FeedbackLinkRepository show method", error);
            throw new Error(error);
        }
    }
    public async create(data: any): Promise<FeedbackLink | any> {
        try {
            const result = await FeedbackLink.create(data);
            if (result && data.send_email && data.employee_id) {
                await this.sendEmail(data);
            }
            return this.show(result.id);
        } catch (error: any) {
            log.error("Error in FeedbackLinkRepository create method", error);
            throw new Error(error);
        }
    }
    public async update(id: number, data: any): Promise<FeedbackLink | any> {
        try {
            const result = await FeedbackLink.findByPk(id);
            if (!result) {
                return false;
            }
            await FeedbackLink.update(data, { where: { id } });
            return this.show(id);
        } catch (error: any) {
            log.error("Error in FeedbackLinkRepository update method", error);
            throw new Error(error);
        }
    }
    public async destroy(id: number): Promise<FeedbackLink | any> {
        try {
            const result = await FeedbackLink.findByPk(id);
            if (!result) {
                return false;
            }
            await FeedbackLink.destroy({ where: { id } });
            return this.show(id);
        } catch (error: any) {
            log.error("Error in FeedbackLinkRepository destroy method", error);
            throw new Error(error);
        }
    }

    public checkValidUrl = async (data: any): Promise<any> => {
        try {
            return await FeedbackLink.findOne({ where: { link: data.link, product_id: data.product_id, status: 'active' } });
        } catch (error: any) {
            log.error("Error in FeedbackLinkRepository checkValidUrl method", error);
            throw new Error(error);
        }
    }

    public checkAcitveUrl = async (data: any): Promise<any> => {
        try {
            const result = await FeedbackLink.findOne({ where: { customer_id: data.customer_id, product_id: data.product_id, status: 'active' } });
            if (!result) {
                return false;
            }
            return result;
        } catch (error: any) {
            log.error("Error in FeedbackLinkRepository checkAcitveUrl method", error);
            throw new Error(error);
        }
    }

    public sendEmail = async (data: any): Promise<any> => {
        try {
            if (data && data.employee_id) {
                const employee = await Employee.findByPk(data.employee_id);
                if (employee && employee.email) {
                    data.email = employee.email;
                    data.name = employee.first_name + ' ' + employee.last_name;
                    data.feedbackLink = data.link;
                    await sendEmail(employee.email, "We'd Love Your Feedback!", 'feedback.email', data);
                } else {
                    throw new Error('Employee email not found');
                }
            } else {
                throw new Error('Employee id not found');
            }

        } catch (error: any) {
            log.error("Error in FeedbackLinkRepository sendEmail method", error);
            throw new Error(error);
        }
    }
}