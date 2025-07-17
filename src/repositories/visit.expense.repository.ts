import VisitExpense from "../models/visit.expense";
import { BaseRepository } from "./base.repository";
import { log } from "../config/logger.config";
import { LIMIT, OFFSET, SORT_BY, SORT_ORDER, VisitExpenseAllowedFields } from "../utils/enum.data";
import { Op } from "sequelize";
import { applyDateRangeFilter, applyFilters } from "../utils/filters.helper";

export class VisitExpenseRepository extends BaseRepository<VisitExpense> {
    public async findAll(attributes?: any): Promise<VisitExpense[] | any> {
        try {
            const { search = '', limit = LIMIT, offset = OFFSET, sortBy = SORT_BY, sortOrder = SORT_ORDER, filters = {}, user, groupBy } = attributes;
            const pageLimit = parseInt(limit) || LIMIT;
            const pageOffset = parseInt(offset) || OFFSET;
            let whereClause: any = {};

            if (search) {
                whereClause[Op.or] = [
                    { travelled_by: { [Op.like]: `%${search}%` } },
                    { amount: { [Op.like]: `%${search}%` } },
                ];
            }

            if (filters) {
                applyFilters(filters, whereClause, VisitExpenseAllowedFields);
            }
            if (filters && filters['start_date'] && filters['end_date']) {
                applyDateRangeFilter(filters, 'start_date', 'end_date', 'createdAt', whereClause);
            }

            const totalRecords = await VisitExpense.count();
            const filteredRecords = await VisitExpense.count({
                where: whereClause,
            });
            const totalPages = Math.ceil(filteredRecords / pageLimit);
            const currentPage = Math.floor(pageOffset / pageLimit) + 1;
            const expenses = await VisitExpense.findAll({
                where: whereClause,
                order: [[sortBy, sortOrder]],
                limit: pageLimit,
                offset: pageOffset,
                logging: true
            });

            return { totalRecords, filteredRecords, totalPages, currentPage, expenses };
        } catch (error: any) {
            log.error("Error in getting visit expenses", error);
            throw error;
        }
    }

    public async show(id: number): Promise<VisitExpense | any> {
        try {
            return await VisitExpense.findByPk(id);
        } catch (error: any) {
            log.error("Error in getting visit expense", error);
            throw error;
        }
    }

    public async create(data: any): Promise<VisitExpense | any> {
        try {
            data.is_approved = data.is_approved ? data.is_approved : null;
            return await VisitExpense.create(data);
        } catch (error: any) {
            log.error("Error in creating visit expense", error);
            throw error;
        }
    }

    public async update(id: number, data: any): Promise<VisitExpense | any> {
        try {
            await VisitExpense.update(data, { where: { id } });
            return this.show(id);
        } catch (error: any) {
            log.error("Error in updating visit expense", error);
            throw error;
        }
    }

    public async destroy(id: number): Promise<VisitExpense | any> {
        try {
            return await VisitExpense.destroy({ where: { id } });
        } catch (error: any) {
            log.error("Error in deleting visit expense", error);
            throw error;
        }
    }

    public async approval(id: number, data: any): Promise<VisitExpense | any> {
        try {
            await VisitExpense.update(data, { where: { id } });
            return this.show(id);
        } catch (error: any) {
            log.error("Error in approving visit expense", error);
            throw error;
        }
    }
}