import Product from "../models/product";
import { ProductTicket } from "../models/product.ticket";
import { BaseRepository } from "./base.repository";
import { log } from "../config/logger.config";
import User from "../models/user";
import Customer from "../models/customer";
import { Op } from "sequelize";
import { LIMIT, OFFSET, ProductTicketAllowedFields, SORT_BY, SORT_ORDER } from '../utils/enum.data';
import { applyFilters } from "../utils/filters.helper";
import CustomerProduct from "../models/customer.product";
import Employee from "../models/employee";
import Designation from "../models/designation";
import TechVisit from "../models/tech.visit";
import { Sequelize } from "sequelize-typescript";
import { hasPermission, hasRolePermission } from "../utils/user.helper";

export class ProductTicketRepository extends BaseRepository<ProductTicket> {
    public async getAll(params: any): Promise<any> {
        const { search, limit, offset, sortBy = SORT_BY, sortOrder = SORT_ORDER, filters, groupBy, user } = params;
        const pageLimit = Number(limit) > 0 ? Number(limit) : LIMIT;
        const pageOffset = Number(offset) >= 0 ? Number(offset) : OFFSET;
        try {
            const whereClause: any = {};
            if (search) {
                whereClause[Op.or] = [
                    { ticket_no: { [Op.like]: `%${search}%` } },
                    { title: { [Op.like]: `%${search}%` } },
                    { description: { [Op.like]: `%${search}%` } },
                    { reference_ticket: { [Op.like]: `%${search}%` } },
                    { priority: { [Op.like]: `%${search}%` } },
                    { status: { [Op.like]: `%${search}%` } },
                    { '$assignedTo.name$': { [Op.like]: `%${search}%` } },
                    { '$createdBy.name$': { [Op.like]: `%${search}%` } },
                    { '$assignedBy.name$': { [Op.like]: `%${search}%` } },
                    { '$customer.company$': { [Op.like]: `%${search}%` } },
                    { '$customerProduct.quantity$': { [Op.like]: `%${search}%` } },
                    { '$customerProduct.product.name$': { [Op.like]: `%${search}%` } }
                ];

            }

            if (filters) {
                applyFilters(filters, whereClause, ProductTicketAllowedFields);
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
                !hasPermission(user?.modules, 'product_ticket', 'read') &&
                !hasRolePermission(user?.roles, 'product_ticket', 'read')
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
            const includeOptions = [
                {
                    model: Customer,
                    as: 'customer',
                    attributes: ['id', 'company'],
                    required: search ? true : false,
                },
                {
                    model: CustomerProduct,
                    as: 'customerProduct',
                    attributes: ['id', 'quantity'],
                    required: search ? true : false,
                    include: [
                        {
                            model: Product,
                            as: 'product',
                            attributes: ['id', 'name'],
                            required: search ? true : false
                        }
                    ]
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
            const totalRecords = await ProductTicket.count();
            const unAssignedCount = await ProductTicket.count({
                where: { assigned_to: null },
            });
            const filteredRecords = await ProductTicket.count({
                where: whereClause,
                include: includeOptions,
            });
            const durationCalculation = `
            CASE
                WHEN \`ProductTicket\`.\`status\` = 'closed'
                THEN DATEDIFF(\`ProductTicket\`.\`updatedAt\`, \`ProductTicket\`.\`createdAt\`)
                ELSE NULL
            END
        `;
            const closedAtCase = `
                CASE
                    WHEN  \`ProductTicket\`.\`status\` = 'closed'
                    THEN \`ProductTicket\`.\`updatedAt\`
                    ELSE NULL
                END
                `;
            const totalPages = Math.ceil(filteredRecords / pageLimit);
            const currentPage = pageOffset / pageLimit + 1;
            const tickets = await ProductTicket.findAll({
                where: whereClause,
                attributes: {
                    include: [[Sequelize.literal(durationCalculation), 'duration'],
                    [Sequelize.literal(closedAtCase), 'closedAt']
                ]
                },
                order: [[sortBy, sortOrder]],
                limit: pageLimit,
                offset: pageOffset,
                include: includeOptions,
            });

            return {
                unAssignedCount, totalRecords, filteredRecords, totalPages, currentPage, tickets: groupBy === 'status' ? await this.groupByStatusProductTickets(tickets) : tickets

            };
        } catch (error: any) {
            log.error("Error in get all product tickets", error);
            throw new Error(error.message);
        }
    }

    public async show(id: number): Promise<ProductTicket | any> {
        try {
            const durationCalculation = `
            CASE
                WHEN \`ProductTicket\`.\`status\` = 'closed'
                THEN DATEDIFF(\`ProductTicket\`.\`updatedAt\`, \`ProductTicket\`.\`createdAt\`)
                ELSE NULL
            END
        `;

            const closedAtCase = `
            CASE
                WHEN  \`ProductTicket\`.\`status\` = 'closed'
                THEN \`ProductTicket\`.\`updatedAt\`
                ELSE NULL
            END
            `;
            const productTicket = await ProductTicket.findByPk(id, {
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
                                attributes: ['id', 'first_name', 'last_name', 'email', 'phone', 'avatar'],
                                where: { is_contact_person: true },
                                required: false,  // important!
                                include: [
                                    {
                                        model: Designation,
                                        as: 'designation',
                                        attributes: ['id', 'name'],
                                        required: false
                                    }
                                ],
                            }
                        ]
                    },
                    {
                        model: CustomerProduct,
                        as: 'customerProduct',
                        attributes: ['id', 'quantity'],
                        include: [
                            {
                                model: Product,
                                as: 'product',
                                attributes: ['id', 'name'],
                            }
                        ]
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
            if (!productTicket) {
                return false;
            }
            return productTicket;
        } catch (error: any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async create(data: any): Promise<ProductTicket | any> {
        try {
            data.created_by = data.user?.id;
            const support = await ProductTicket.create(data);
            if (!support) {
                return false;
            }
            return this.show(support.id);
        } catch (error: any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async update(id: number, data: any): Promise<ProductTicket | any> {
        try {
            const assigned_by = data.user?.id;
            data.assigned_by = assigned_by;
            const support = await ProductTicket.findByPk(id);
            if (!support) {
                return false;
            }
            await ProductTicket.update(data, { where: { id } });
            return this.show(id);
        } catch (error: any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async destroy(id: number): Promise<ProductTicket | any> {
        try {
            const productTicket = await ProductTicket.findByPk(id);
            if (!productTicket) {
                return false;
            }
            return await ProductTicket.destroy({ where: { id } });
        } catch (error: any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async fetchByCustomerId(id: number, params: any): Promise<ProductTicket | any> {
        try {
            const { search = '', limit, offset, sortBy = SORT_BY, sortOrder = SORT_ORDER, filters } = params;
            const pageLimit = parseInt(limit) || LIMIT;
            const pageOffset = parseInt(offset) || OFFSET;

            const whereClause: any = {
                customer_id: id
            };

            // Apply search filters
            if (search) {
                whereClause[Op.or] = [
                    { ticket_no: { [Op.like]: `%${search}%` } },
                    { title: { [Op.like]: `%${search}%` } },
                    { description: { [Op.like]: `%${search}%` } },
                    { reference_ticket: { [Op.like]: `%${search}%` } },
                    { priority: { [Op.like]: `%${search}%` } },
                    { status: { [Op.like]: `%${search}%` } },
                    { '$assignedTo.name$': { [Op.like]: `%${search}%` } },
                    { '$createdBy.name$': { [Op.like]: `%${search}%` } },
                    { '$assignedBy.name$': { [Op.like]: `%${search}%` } },
                    { '$customer.company$': { [Op.like]: `%${search}%` } },
                    { '$customerProduct.quantity$': { [Op.like]: `%${search}%` } },
                    { '$customerProduct.product.name$': { [Op.like]: `%${search}%` } }
                ];
            }

            // Apply date filters
            if (filters?.start_date && filters?.end_date) {
                whereClause.createdAt = {
                    [Op.between]: [new Date(filters['start_date']), new Date(filters['end_date'])],
                };
            }

            // Apply other filters
            if (filters) {
                applyFilters(filters, whereClause, ProductTicketAllowedFields);
            }

            const includeOptions = [
                {
                    model: CustomerProduct,
                    as: 'customerProduct',
                    attributes: ['id', 'quantity'],
                    include: [
                        {
                            model: Product,
                            as: 'product',
                            attributes: ['id', 'name']
                        }
                    ]
                },
                {
                    model: User,
                    as: 'assignedTo',
                    attributes: ['id', 'name']
                },
                {
                    model: User,
                    as: 'assignedBy',
                    attributes: ['id', 'name']
                },
                {
                    model: User,
                    as: 'createdBy',
                    attributes: ['id', 'name']
                },
                {
                    model: Customer,
                    as: 'customer',
                    attributes: ['id', 'company']
                }
            ];

            const totalRecords = await ProductTicket.count({
                where: { customer_id: id },
                distinct: true,
                include: includeOptions
            });

            const filteredRecords = await ProductTicket.count({
                where: whereClause,
                distinct: true,
                include: includeOptions
            });

            const totalPages = Math.ceil(filteredRecords / pageLimit);
            const currentPage = Math.floor(pageOffset / pageLimit) + 1;

            const tickets = await ProductTicket.findAll({
                where: whereClause,
                include: includeOptions,
                limit: pageLimit,
                offset: pageOffset,
                order: [[sortBy, sortOrder]]
            });

            return {
                tickets,
                totalRecords,
                filteredRecords,
                totalPages,
                currentPage
            };
        } catch (error: any) {
            log.error("", error);
            throw new Error(error);
        }
    }


    public async changeStatusOrPriority(id: number, data: { [key: string]: string }, field: string): Promise<ProductTicket | any> {
        try {
            const updateData = { [field]: data[field] };
            const result = await ProductTicket.findByPk(id);
            if (!result) {
                return false;
            }
            await ProductTicket.update(updateData, { where: { id } });
            return this.show(id);
        } catch (error: Error | any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async assign(id: number, data: any): Promise<ProductTicket | any> {
        try {
            const updateData = { assigned_to: data.assigned_to, assigned_by: data.user?.id };
            const result = await ProductTicket.findByPk(id);
            if (!result) {
                return false;
            }
            await ProductTicket.update(updateData, { where: { id } });
            return this.show(result!.id);
        } catch (error: Error | any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async findByTicketNumber(ticket_no: string): Promise<ProductTicket | any> {
        try {
            const support = await ProductTicket.findOne({ where: { ticket_no: ticket_no } });
            if (!support) {
                return false;
            }
            return support;
        } catch (error: any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    private async groupByStatusProductTickets(tickets: ProductTicket[]) {
        const groupedProductTickets = tickets.reduce((acc: any, ticket) => {
            const status = ticket.status;
            if (!acc[status]) {
                acc[status] = [];
            }
            acc[status].push(ticket);
            return acc;
        }, {});
        return groupedProductTickets;
    }
}