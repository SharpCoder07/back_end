import { AnonymousTicket } from "../models/anonymous.ticket";
import { BaseRepository } from "./base.repository";
import Customer from "../models/customer";
import Product from "../models/product";
import { Op, Sequelize } from "sequelize";
import { LIMIT, OFFSET, AnonymousTicketAllowedFields, SORT_BY, SORT_ORDER } from "../utils/enum.data";
import { applyFilters } from "../utils/filters.helper";
import User from "../models/user";
import { log } from "../config/logger.config";
import Employee from "../models/employee";
import Designation from "../models/designation";
import TechVisit from "../models/tech.visit";
import { hasPermission, hasRolePermission } from "../utils/user.helper";

export class AnonymousTicketRepository extends BaseRepository<AnonymousTicket> {

    public async getAll(params: any) {
        try {
            const { search = '', limit, offset, sortBy = SORT_BY, sortOrder = SORT_ORDER, filters, customer_id = '', groupBy, user } = params || {};
            const pageLimit = Number(limit) > 0 ? Number(limit) : LIMIT;
            const pageOffset = Number(offset) >= 0 ? Number(offset) : OFFSET;
            const whereClause: any = {};
            if (search) {
                whereClause[Op.or] = [
                    { ticket_no: { [Op.like]: `%${search}%` } },
                    { title: { [Op.like]: `%${search}%` } },
                    { description: { [Op.like]: `%${search}%` } },
                    { priority: { [Op.like]: `%${search}%` } },
                    { status: { [Op.like]: `%${search}%` } },
                    { '$assignedTo.name$': { [Op.like]: `%${search}%` } },
                    { '$createdBy.name$': { [Op.like]: `%${search}%` } },
                    { '$assignedBy.name$': { [Op.like]: `%${search}%` } },
                    { '$customer.company$': { [Op.like]: `%${search}%` } },
                    { '$product.name$': { [Op.like]: `%${search}%` } }
                ];

            }

            if (filters) {
                applyFilters(filters, whereClause, AnonymousTicketAllowedFields);
            }
            if (filters && filters['start_date'] && filters['end_date']) {
                const startDate = new Date(filters['start_date']);
                const endDate = new Date(filters['end_date']);

                // Ensure full end of the day is included
                endDate.setHours(23, 59, 59, 999);

                whereClause.createdAt = {
                    [Op.gte]: startDate,
                    [Op.lte]: endDate,
                };
            }
            if (customer_id) {
                whereClause.customer_id = customer_id;
            }
            const permissionWhereClause = !user?.is_super_admin &&
                !hasPermission(user?.modules, 'lead', 'read') &&
                !hasRolePermission(user?.roles, 'lead', 'read')
                ? {
                    [Op.or]: [
                        { 'assigned_to': user?.id },
                        { 'fv_assigned_to': user?.id },
                        { 'created_by': user?.id }
                    ]
                }
                : {};
            const combinedConditions: any[] = [];
            combinedConditions.push(permissionWhereClause);
            whereClause[Op.and] = combinedConditions;

            const includeOptions = [
                {
                    model: Customer,
                    as: 'customer',
                    attributes: ['id', 'company'],
                    required: search ? true : false,
                },
                {
                    model: Product,
                    as: 'product',
                    attributes: ['id', 'name'],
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
            ];
            const totalRecords = await AnonymousTicket.count();
            const unAssignedCount = await AnonymousTicket.count({
                where: { assigned_to: null },
            });
            const filteredRecords = await AnonymousTicket.count({
                where: whereClause,
                include: includeOptions,
            });
            const durationCalculation = `
                CASE
                    WHEN \`AnonymousTicket\`.\`status\` = 'closed'
                    THEN DATEDIFF(\`AnonymousTicket\`.\`updatedAt\`, \`AnonymousTicket\`.\`createdAt\`)
                    ELSE NULL
                END
            `;
            const closedAtCase = `
                CASE
                    WHEN  \`AnonymousTicket\`.\`status\` = 'closed'
                    THEN \`AnonymousTicket\`.\`updatedAt\`
                    ELSE NULL
                END
                `;
            const currentPage = Math.floor(pageOffset / pageLimit) + 1;
            const totalPages = Math.ceil(filteredRecords / pageLimit);
            const tickets = await AnonymousTicket.findAll({
                where: whereClause,
                 attributes: {
                    include: [[Sequelize.literal(durationCalculation), 'duration'],
                    [Sequelize.literal(closedAtCase), 'closedAt']],
                },
                order: [[sortBy, sortOrder]],
                limit: pageLimit,
                offset: pageOffset,
                include: includeOptions,
            });

            return { unAssignedCount, totalRecords, filteredRecords, totalPages, currentPage, tickets: groupBy === 'status' ? await this.groupByStatus(tickets) : tickets };
        } catch (error: Error | any) {
            log.error("Error in AnonymousTicketRepository getAll method", error);
            throw new Error(error.message);
        }
    }

    public async create(data: any): Promise<AnonymousTicket | any> {
        try {

            data.created_by = data.user.id;
            const result = await AnonymousTicket.create(data);
            return await this.show(result.id);
        } catch (error: Error | any) {
            log.error("Error in AnonymousTicketRepository create method", error);
            throw new Error(error.message);
        }
    }

    public async update(id: number, data: any): Promise<AnonymousTicket | any> {
        try {
            const ticket = await AnonymousTicket.findByPk(id);
            if (!ticket) {
                return false;
            }
            await ticket.update(data);
            return await this.show(id);
        } catch (error: Error | any) {
            log.error("Error in AnonymousTicketRepository update method", error);
            throw new Error(error.message);
        }
    }

    public async show(id: number): Promise<AnonymousTicket | any> {
        try {
            const durationCalculation = `
                CASE
                    WHEN \`AnonymousTicket\`.\`status\` = 'closed'
                    THEN DATEDIFF(\`AnonymousTicket\`.\`updatedAt\`, \`AnonymousTicket\`.\`createdAt\`)
                    ELSE NULL
                END
            `;
            const closedAtCase = `
                CASE
                    WHEN  \`AnonymousTicket\`.\`status\` = 'closed'
                    THEN \`AnonymousTicket\`.\`updatedAt\`
                    ELSE NULL
                END
                `;
            const ticket = await AnonymousTicket.findByPk(id, {
                attributes: {
                    include: [[Sequelize.literal(durationCalculation), 'duration'],
                    [Sequelize.literal(closedAtCase), 'closedAt']
                ]
                },
                include: [
                    {
                        model: Customer,
                        as: 'customer',
                        attributes: ['id', 'company'],
                        include: [
                            {
                                model: Employee,
                                as: 'employees',
                                attributes: ['id', 'first_name', 'last_name', 'phone', 'email'],
                                include: [
                                    {
                                        model: Designation,
                                        as: 'designation',
                                        attributes: ['id', 'name'],
                                    }
                                ]
                            },
                        ],
                    },
                    {
                        model: Product,
                        as: 'product',
                        attributes: ['id', 'name'],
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
                        model: TechVisit,
                        as: 'techVisits',
                        order: [['visited_at', 'DESC']],
                        // attributes: ['id', 'name'],
                    },
                ]
            });
            if (!ticket) {
                return false;
            }
            return ticket;
        } catch (error: Error | any) {
            log.error("Error in AnonymousTicketRepository show method", error);
            throw new Error(error.message);
        }
    }

    public async findByTicketNumber(ticket_no: string): Promise<AnonymousTicket | any> {
        try {
            const ticket = await AnonymousTicket.findOne({
                where: { ticket_no: ticket_no },
            });
            if (!ticket) {
                return false;
            }
            return ticket;
        } catch (error: Error | any) {
            log.error("Error in AnonymousTicketRepository findByTicketNumber method", error);
            throw new Error(error.message);
        }
    }

    public async assign(id: number, data: any): Promise<AnonymousTicket | any> {
        try {
            const ticket = await AnonymousTicket.findByPk(id);
            if (!ticket) {
                return false;
            }
            data.assigned_by = data.user.id;
            await ticket.update(data);
            return await this.show(id);
        } catch (error: Error | any) {
            log.error("Error in AnonymousTicketRepository assign method", error);
            throw new Error(error.message);
        }
    }

    public async changeStatusOrPriority(id: number, data: any, field: string): Promise<AnonymousTicket | any> {
        try {
            const updateData = { [field]: data[field] };
            const result = await AnonymousTicket.findByPk(id);
            if (!result) {
                return false;
            }
            await AnonymousTicket.update(updateData, { where: { id } });
            return this.show(id);
        } catch (error: Error | any) {
            log.error("Error in AnonymousTicketRepository changeStatusOrPriority method", error);
            throw new Error(error.message);
        }
    }

    public async delete(id: number): Promise<boolean> {
        try {
            const result = await AnonymousTicket.destroy({
                where: { id: id }
            });
            return result > 0;
        } catch (error: Error | any) {
            log.error("Error in AnonymousTicketRepository delete method", error);
            throw new Error(error.message);
        }
    }

    public async getByCustomerId(id: number, params: any): Promise<AnonymousTicket | any> {
        try {
            if (id) {
                params.customer_id = id;
            }
            const result = await this.getAll(params);
            return result;
        } catch (error: Error | any) {
            log.error("Error in AnonymousTicketRepository getByCustomerId method", error);
            throw new Error(error.message);
        }
    }

     private async groupByStatus(tickets: AnonymousTicket[]) {
            const groupedAnonymousTickets = tickets.reduce((acc: any, ticket) => {
                const status = ticket.status;
                if (!acc[status]) {
                    acc[status] = [];
                }
                acc[status].push(ticket);
                return acc;
            }, {});
            return groupedAnonymousTickets;
        }

}