import TechVisit from '../models/tech.visit';
import { BaseRepository } from "./base.repository";
import { log } from "../config/logger.config";
import { applyDateRangeFilter, applyFilters } from "../utils/filters.helper";
import User from "../models/user";
import { LIMIT, OFFSET, SORT_BY, SORT_ORDER, TechVisitAllowedFields } from '../utils/enum.data';
import { Op } from 'sequelize';

export class TechVisitRepository extends BaseRepository<TechVisit> {
    public getAll = async (attributes: any) => {
        try {
                    const { search = '', limit, offset, sortBy = SORT_BY, sortOrder = SORT_ORDER, filters, user, groupBy, customer_id } = attributes;
                    const pageLimit = parseInt(limit) || LIMIT;
                    const pageOffset = parseInt(offset) || OFFSET;
                    let whereClause: any = {};
                    if (customer_id) {
                        whereClause = { customer_id };
                    }
                    if (search) {
                        whereClause[Op.or] = [
                            { visited_at: { [Op.like]: `%${search}%` } },
                            { destination: { [Op.like]: `%${search}%` } },
                            { remark: { [Op.like]: `%${search}%` } },
                            { '$approvedBy.name$': { [Op.like]: `%${search}%` } },
                        ];
                    }
                    
                    if (filters) {
                        applyFilters(filters, whereClause, TechVisitAllowedFields);
                    }
                    if (filters && filters['start_date'] && filters['end_date']) {
                        applyDateRangeFilter(filters, 'start_date', 'end_date', 'createdAt', whereClause);
                    }
                    
                    const includeOptions = [
                        {
                            model: User,
                            as: 'approvedBy',
                            attributes: ['id', 'name'],
                        },
                        
                    ];
                    const totalRecords = await TechVisit.count();
                    const filteredRecords = await TechVisit.count({
                        where: whereClause,
                        include: includeOptions,
                    });
                    const totalPages = Math.ceil(filteredRecords / pageLimit);
                    const currentPage = Math.floor(pageOffset / pageLimit) + 1;
                    const visits = await TechVisit.findAll({
                        where: whereClause,
                        order: [[sortBy, sortOrder]],
                        limit: pageLimit,
                        offset: pageOffset,
                        include: includeOptions,
                        logging: true
                    });
        
                    return { totalRecords, filteredRecords, totalPages, currentPage, visits };
                } catch (error: Error | any) {
            log.error("Error in SubscriptionTicketService getAll method", error);
            throw new Error(error.message);
        }
    }

    public async get(id: number) {
        try {
            return await TechVisit.findByPk(id);
        } catch (error: any) {
            log.error("Error in SubscriptionTicketService get method", error);
            throw new Error(error.message);
        }
    }

    public async create(data: any) {
        try {
            return await TechVisit.create(data);
        } catch (error: any) {
            log.error("Error in SubscriptionTicketService create method", error);
            throw new Error(error.message);
        }
    }

    public async update(id: number, item: TechVisit): Promise<TechVisit | any> {
        try {
            await TechVisit.update(item, { where: { id } });
            return await this.get(id);
        } catch (error: any) {
            log.error("Error in SubscriptionTicketService update method", error);
            throw new Error(error.message);
        }
    }

    public async delete(id: number): Promise<TechVisit | any> {
        try {
            return await TechVisit.destroy({ where: { id } });
        } catch (error: any) {
            log.error("Error in SubscriptionTicketService delete method", error);
            throw new Error(error.message);
        }
    }

    public getByCustomerId = async (customerId: number, params: any) => {
        try {
            if (customerId) {
                params.customer_id = customerId;
                params.flag = 'customer';
            }
            return await this.getAll(params);
        } catch (error: Error | any) {
            log.error("Error in SubscriptionTicketService getByCustomerId method", error);
            throw new Error(error.message);
        }
    }

    public approval = async (id: number, data: any) => {
        try {
            await TechVisit.update(data, { where: { id } });
            return await this.get(id);
        } catch (error: any) {
            log.error("Error in SubscriptionTicketService approval method", error);
            throw new Error(error.message);
        }
    }
}