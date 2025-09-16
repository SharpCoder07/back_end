import { log } from "../config/logger.config";
import { BaseRepository } from "./base/base.repository";
import { SubscriptionTicket } from "../models/subscription.ticket";
import Customer from "../models/customer";
import Plan from "../models/plan";
import Employee from "../models/employee";
import CheckList from "../models/checklist";
import User from "../models/user";
import Subscription from "../models/subscription";
import { Op } from "sequelize";
import { LIMIT, OFFSET, SORT_BY, SORT_ORDER, SubscriptionTicketAllowedFields } from "../utils/enum.data";
import { applyFilters } from "../utils/filters.helper";
import Designation from "../models/designation";
import TechVisit from "../models/tech.visit";
import { Sequelize } from "sequelize-typescript";
import { hasPermission, hasRolePermission } from "../utils/user.helper";

export class SubscriptionTicketRepository extends BaseRepository<SubscriptionTicket> {
    public async findAll(params: any): Promise<SubscriptionTicket[] | any> {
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
                    { '$employee.first_name$': { [Op.like]: `%${search}%` } },
                    { '$employee.last_name$': { [Op.like]: `%${search}%` } },
                    { '$assignedBy.name$': { [Op.like]: `%${search}%` } },
                    { '$checklist.name$': { [Op.like]: `%${search}%` } },
                    { '$subscription.plan.name$': { [Op.like]: `%${search}%` } },
                    { '$subscription.customer.company$': { [Op.like]: `%${search}%` } },
                ];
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
            const permissionWhereClause = !user?.is_super_admin &&
                !hasPermission(user?.modules, 'subscription_ticket', 'read') &&
                !hasRolePermission(user?.roles, 'subscription_ticket', 'read')
                ? {
                    [Op.or]: [
                        { 'assigned_to': user?.id },
                        { 'created_by': user?.id }
                    ]
                }
                : {};
            const combinedConditions: any[] = [];
            combinedConditions.push(permissionWhereClause);
            whereClause[Op.and] = combinedConditions;

            if (filters) {
                applyFilters(filters, whereClause, SubscriptionTicketAllowedFields);
            }
            const includeOptions = [
                {
                    model: CheckList,
                    as: 'checklist',
                    attributes: ['id', 'name'],
                },
                {
                    model: Employee,
                    as: 'employee',
                    attributes: ['id', 'first_name', 'last_name'],
                },
                {
                    model: User,
                    as: 'assignedTo',
                    attributes: ['id', 'name'],
                },
                {
                    model: User,
                    as: 'assignedBy',
                    attributes: ['id', 'name'],
                },
                {
                    model: Subscription,
                    as: 'subscription',
                    include: [
                        { model: Plan, as: 'plan', attributes: ['id', 'name', 'no_of_tickets'], required: search ? true : false },
                        { model: Customer, as: 'customer', attributes: ['id', 'company'], required: search ? true : false },
                    ],
                }
            ];
            if (customer_id) {
                whereClause['$subscription.customer.id$'] = customer_id;
            }
            const totalRecords = await SubscriptionTicket.count();
            const unAssignedCount = await SubscriptionTicket.count({
                where: { assigned_to: null },
            });
            const filteredRecords = await SubscriptionTicket.count({
                where: whereClause,
                include: includeOptions
            });
            const durationCalculation = `
            CASE
                WHEN \`SubscriptionTicket\`.\`status\` = 'closed'
                THEN DATEDIFF(\`SubscriptionTicket\`.\`updatedAt\`, \`SubscriptionTicket\`.\`createdAt\`)
                ELSE NULL
            END
        `;
            const closedAtCase = `
            CASE
                WHEN  \`SubscriptionTicket\`.\`status\` = 'closed'
                THEN \`SubscriptionTicket\`.\`updatedAt\`
                ELSE NULL
            END
            `;

            const currentPage = Math.floor(pageOffset / pageLimit) + 1;
            const totalPages = Math.ceil(filteredRecords / pageLimit);
            const tickets = await SubscriptionTicket.findAll({
                where: whereClause,
                attributes: {
                    include: [[Sequelize.literal(durationCalculation), 'duration'],
                    [Sequelize.literal(closedAtCase), 'closedAt']
                    ]
                },
                order: [[sortBy, sortOrder]],
                limit: pageLimit,
                offset: pageOffset,
                include: includeOptions
            });
            return { unAssignedCount, totalRecords, filteredRecords, totalPages, currentPage, tickets: groupBy === 'status' ? await this.groupByStatus(tickets) : tickets };

        } catch (error: Error | any) {
            log.error("Error in find all subscription tickets", error);
            throw new Error(error.message);
        }
    }

    public async show(id: number | string): Promise<SubscriptionTicket | any> {
        try {
            const durationCalculation = `
                CASE
                    WHEN \`SubscriptionTicket\`.\`status\` = 'closed'
                    THEN DATEDIFF(\`SubscriptionTicket\`.\`updatedAt\`, \`SubscriptionTicket\`.\`createdAt\`)
                    ELSE NULL
                END
            `;
            const closedAtCase = `
                CASE
                    WHEN  \`SubscriptionTicket\`.\`status\` = 'closed'
                    THEN \`SubscriptionTicket\`.\`updatedAt\`
                    ELSE NULL
                END
                `;
            const result = await SubscriptionTicket.findByPk(id, {
                 attributes: {
                    include: [[Sequelize.literal(durationCalculation), 'duration'],
                    [Sequelize.literal(closedAtCase), 'closedAt']
                    ]
                },
                include: [
                    {
                        model: CheckList,
                        attributes: ['id', 'name'],
                    },
                    {
                        model: Employee,
                        attributes: ['id', 'first_name', 'last_name'],
                    },
                    {
                        model: User,
                        as: 'assignedTo',
                        attributes: ['id', 'name'],
                    },
                    {
                        model: User,
                        as: 'assignedBy',
                        attributes: ['id', 'name'],
                    },
                    {
                        model: User,
                        as: 'createdBy',
                        attributes: ['id', 'name'],
                    },
                    {
                        model: Subscription,
                        include: [
                            { model: Plan, attributes: ['id', 'name', 'no_of_tickets'] },
                            {
                                model: Customer, as: 'customer', attributes: ['id', 'company'],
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
                                    }
                                ]
                            },
                        ],
                    },
                    {
                        model: TechVisit,
                        as: 'techVisits',
                        order: [['visited_at', 'DESC']],
                        // attributes: ['id', 'name'],
                    },
                ]
            });
            if (!result) {
                return false;
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in sho subscription ticket", error);
            throw new Error(error.message);
        }
    }

    public async create(data: any): Promise<SubscriptionTicket | any> {
        try {
            data.created_by = data.user?.id;
            const result = await SubscriptionTicket.create(data);
            if (!result) {
                return false;
            }
            return this.show(result.id);
        } catch (error: Error | any) {
            log.error("Error in create subscription ticket", error);
            throw new Error(error.message);
        }
    }

    public async update(id: number, data: any): Promise<SubscriptionTicket | any> {
        try {
            const result = await SubscriptionTicket.update(data, { where: { id: id } });
            if (!result) {
                return false;
            }
            return this.show(id);
        } catch (error: Error | any) {
            log.error("Error in update subscription ticket", error);
            throw new Error(error.message);
        }
    }

    public async delete(id: number): Promise<SubscriptionTicket | any> {
        try {
            const result = await SubscriptionTicket.destroy({ where: { id: id } });
            if (!result) {
                return false;
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in delete ticket", error);
            throw new Error(error.message);
        }
    }

    public async changeStatusOrPriority(id: number, data: { [key: string]: string }, field: string): Promise<SubscriptionTicket | any> {
        try {
            const updateData = { [field]: data[field] };

            const result = await SubscriptionTicket.update(updateData, { where: { id } });
            if (!result) {
                return false;
            }
            return this.show(id);
        } catch (error: Error | any) {
            log.error("Error in changeStatus or priority", error);
            throw new Error(error.message);
        }
    }

    public async findByTicketNumber(ticket_no: string): Promise<SubscriptionTicket | any> {
        try {
            const support = await SubscriptionTicket.findOne({ where: { ticket_no: ticket_no } });
            if (!support) {
                return false;
            }
            return support;
        } catch (error: any) {
            log.error("Error in find subscription ticket by ticket number", error);
            throw new Error(error.message);
        }
    }

    public async assign(id: number, data: any): Promise<SubscriptionTicket | any> {
        try {
            const updateData = { assigned_to: data.assigned_to };
            const result = await SubscriptionTicket.findByPk(id);
            if (!result) {
                return false;
            }
            await SubscriptionTicket.update(updateData, { where: { id } });
            return this.show(result!.id);
        } catch (error: Error | any) {
            log.error("Error in assign subscription ticket", error);
            throw new Error(error.message);
        }
    }

    public getByCustomerId = async (customerId: number, params: any) => {
        try {
            if (customerId) {
                params.customer_id = customerId;
            }

            return await this.findAll(params);
        } catch (error: Error | any) {
            log.error("Error in SubscriptionTicketService getByCustomerId method", error);
            throw new Error(error.message);
        }
    }

    private async groupByStatus(tickets: SubscriptionTicket[]) {
        const groupedSubscriptionTickets = tickets.reduce((acc: any, ticket) => {
            const status = ticket.status;
            if (!acc[status]) {
                acc[status] = [];
            }
            acc[status].push(ticket);
            return acc;
        }, {});
        return groupedSubscriptionTickets;
    }
}