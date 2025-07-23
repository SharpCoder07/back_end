import { BaseRepository } from "./base.repository";
import FieldVisit from "../models/field.visit";
import { log } from "../config/logger.config";
import { FieldVisitAllowedFields, LIMIT, OFFSET, SORT_BY, SORT_ORDER } from "../utils/enum.data";
import { Op, where } from 'sequelize';
import { applyDateRangeFilter, applyFilters } from "../utils/filters.helper";
import User from "../models/user";
import Customer from "../models/customer";
import { hasPermission, hasRolePermission } from "../utils/user.helper";
import { NotificationService } from "../services/notification.service";
import VisitExpense from "../models/visit.expense";




export class FieldVisitRepository extends BaseRepository<FieldVisit> {
    private notificationService: NotificationService;
    constructor() {
        super();
        this.notificationService = new NotificationService();
    }

    public async findAll(attributes?: any): Promise<FieldVisit[] | any> {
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
                    { visit_date: { [Op.like]: `%${search}%` } },
                    { origin: { [Op.like]: `%${search}%` } },
                    { destination: { [Op.like]: `%${search}%` } },
                    { purpose: { [Op.like]: `%${search}%` } },
                    { remarks: { [Op.like]: `%${search}%` } },
                    { contact_person_name: { [Op.like]: `%${search}%` } },
                    { contact_person_number: { [Op.like]: `%${search}%` } },
                    { contact_person_email: { [Op.like]: `%${search}%` } },
                    { status: { [Op.like]: `%${search}%` } },
                    { '$assignedTo.name$': { [Op.like]: `%${search}%` } },
                    { '$createdBy.name$': { [Op.like]: `%${search}%` } },
                    { '$updatedBy.name$': { [Op.like]: `%${search}%` } },
                    { '$assignedBy.name$': { [Op.like]: `%${search}%` } },
                    { '$customer.company$': { [Op.like]: `%${search}%` } },
                ];
            }
            if (!user?.is_super_admin && !hasPermission(user?.modules, 'field_visit', 'read') && !hasRolePermission(user?.roles, 'field_visit', 'read')) {
                whereClause = {
                    [Op.or]: [
                        { assigned_to: user?.id },
                        { created_by: user?.id },
                        { coworker_id: user?.id },
                    ],
                };
            }
            if (filters) {
                applyFilters(filters, whereClause, FieldVisitAllowedFields);
            }
            if (filters && filters['start_date'] && filters['end_date']) {
                applyDateRangeFilter(filters, 'start_date', 'end_date', 'createdAt', whereClause);
            }
            if (filters && filters['visit_date_from'] && filters['visit_date_to']) {
                applyDateRangeFilter(filters, 'visit_date_from', 'visit_date_to', 'visit_date', whereClause);
            }
            const includeOptions = [
                {
                    model: Customer,
                    as: 'customer',
                    attributes: ['id', 'company'],
                },
                {
                    model: User,
                    as: 'assignedTo',
                    attributes: ['id', 'name'],
                },
                {
                    model: User,
                    as: 'coworker',
                    attributes: ['id', 'name'],
                },
                {
                    model: User,
                    as: 'createdBy',
                    attributes: ['id', 'name'],
                },
                {
                    model: User,
                    as: 'assignedBy',
                    attributes: ['id', 'name'],
                },
                {
                    model: User,
                    as: 'updatedBy',
                    attributes: ['id', 'name'],
                },
            ];
            const totalRecords = await FieldVisit.count();
            const filteredRecords = await FieldVisit.count({
                where: whereClause,
                include: includeOptions,
            });
            const totalPages = Math.ceil(filteredRecords / pageLimit);
            const currentPage = Math.floor(pageOffset / pageLimit) + 1;
            const fieldVisits = await FieldVisit.findAll({
                where: whereClause,
                order: [[sortBy, sortOrder]],
                limit: pageLimit,
                offset: pageOffset,
                include: includeOptions,
                logging: true
            });

            return { totalRecords, filteredRecords, totalPages, currentPage, visits: groupBy === 'status' ? await this.groupByStatus(fieldVisits) : fieldVisits };
        } catch (error: any) {
            console.error("Error in getting field visit", error);
            log.error("Error in getting field visit", error);
            throw error;

        }
    }

    public async get(id: string | number): Promise<FieldVisit | null> {
        try {
            const includeOptions = [
                {
                    model: Customer,
                    as: 'customer',
                    attributes: ['id', 'company'],
                },
                {
                    model: User,
                    as: 'assignedTo',
                    attributes: ['id', 'name'],
                },
                {
                    model: User,
                    as: 'createdBy',
                    attributes: ['id', 'name'],
                },
                {
                    model: User,
                    as: 'assignedBy',
                    attributes: ['id', 'name'],
                },
                {
                    model: User,
                    as: 'coworker',
                    attributes: ['id', 'name'],
                },
                {
                    model: User,
                    as: 'updatedBy',
                    attributes: ['id', 'name'],
                },
                {
                    model: VisitExpense,
                    as: 'visitExpenses',
                },
            ];
            const fieldVisit = await FieldVisit.findByPk(id, { include: includeOptions });
            return fieldVisit;
        } catch (error: any) {
            console.error("Error in getting field visit", error);
            log.error("Error in getting field visit", error);
            throw error;
        }
    }

    public async getByUserId(id: number | string): Promise<FieldVisit | null> {
        try {
            const includeOptions = [
                {
                    model: Customer,
                    as: 'customer',
                    attributes: ['id', 'company'],
                },
                {
                    model: User,
                    as: 'assignedTo',
                    attributes: ['id', 'name'],
                },
                {
                    model: User,
                    as: 'createdBy',
                    attributes: ['id', 'name'],
                },
                {
                    model: User,
                    as: 'assignedBy',
                    attributes: ['id', 'name'],
                },
                {
                    model: User,
                    as: 'updatedBy',
                    attributes: ['id', 'name'],
                },
            ];
            const fieldVisit = await FieldVisit.findOne({ where: { created_by: id }, include: includeOptions });
            return fieldVisit;
        } catch (error: any) {
            console.error("Error in getting field visit", error);
            log.error("Error in getting field visit", error);
            throw error;
        }
    }

    public async create(data: any): Promise<FieldVisit | any> {
        try {
            data.created_by = data?.user?.id;
            const fieldVisit = await FieldVisit.create(data);
            return fieldVisit;
        } catch (error: any) {
            console.error("Error in creating field visit", error);
            log.error("Error in creating field visit", error);
            throw error;
        }
    }

    public async update(id: number, data: any): Promise<FieldVisit | any> {
        try {
            data.updated_by = data?.user?.id;
            if (data?.assigned_to) {
                data.assigned_by = data?.user?.id;
            }
            await FieldVisit.update(data, { where: { id } });
            return this.get(id);
        } catch (error: any) {
            console.error("Error in updating field visit", error);
            log.error("Error in updating field visit", error);
            throw error;
        }
    }

    public async delete(id: string | number): Promise<FieldVisit | any> {
        try {
            const fieldVisit = await FieldVisit.destroy({ where: { id } });
            return fieldVisit;
        } catch (error: any) {
            console.error("Error in deleting field visit", error);
            log.error("Error in deleting field visit", error);
            throw error;
        }
    }

    public async assign(assignToId: number, data: any): Promise<FieldVisit | any> {
        try {
            const fieldVisitIds = data?.field_visit_ids
            const actionedBy = data.assigned_by = data?.user?.id;
            const fieldVisits = await FieldVisit.update(
                { assigned_to: assignToId },
                {
                    where: {
                        id: { [Op.in]: fieldVisitIds },
                    },
                }
            );
            await this.notificationService.create({
                triggered_by: actionedBy,
                actioned_by: actionedBy,
                user_id: assignToId,
                title: 'Field Visit Assignment',
                ipAddress: data.ipAddress,
                userAgent: data.userAgent,
                message: `has assigned a lead to you`
            });
            return fieldVisits;
        } catch (error: any) {
            console.error("Error in assigning field visit", error);
            log.error("Error in assigning field visit", error);
            throw error;
        }
    }

    public async changeStatus(id: number, data: any): Promise<FieldVisit | any> {
        try {
            const { status } = data;
            await FieldVisit.update({ status }, { where: { id } });
            return this.get(id);
        } catch (error: any) {
            console.error("Error in updating field visit", error);
            log.error("Error in updating field visit", error);
            throw error;
        }
    }

    private async groupByStatus(fieldVisits: FieldVisit[]) {
        const groupedFieldVisits = fieldVisits.reduce((acc: any, fieldVisit) => {
            const status = fieldVisit.status;
            if (!acc[status]) {
                acc[status] = [];
            }
            acc[status].push(fieldVisit);
            return acc;
        }, {});
        return groupedFieldVisits;
    }

    public getByCustomerId = async (id: number, params: any) => {
        try {
            return await this.findAll({ ...params, customer_id: id });
        } catch (error: any) {
            console.error("Error in getting field visit by customer id", error);
            log.error("Error in getting field visit by customer id", error);
            throw error;
        }
    }

    public async assignCoworker(id: number, data: any): Promise<FieldVisit | any> {
        try {
            const { coworker_id } = data;
            const fieldVisit = await FieldVisit.update(
                { coworker_id },
                { where: { id } }
            );
            if (!fieldVisit) {
                return false;
            }
            return this.get(id);
        } catch (error: any) {
            console.error("Error in assigning field visit", error);
            log.error("Error in assigning field visit", error);
            throw error;
        }
    }
}