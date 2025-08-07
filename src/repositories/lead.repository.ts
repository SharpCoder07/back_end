import { BaseRepository } from "./base/base.repository";
import { Lead } from "../models/lead";
import * as xlsx from 'xlsx';
import { Includeable, Op } from "sequelize";
import { applyDateRangeFilter, applyFilters } from "../utils/filters.helper";
import { log } from "../config/logger.config";
import User from "../models/user";
import Customer from "../models/customer";
import Product from "../models/product";
import { ACTION, LeadAllowedFields, LIMIT, OFFSET, SORT_BY, SORT_ORDER } from "../utils/enum.data";
import { SystemLogsService } from "../services/system.logs.services";
import { NotificationService } from "../services/notification.service";
import { hasPermission, hasRolePermission } from "../utils/user.helper";
import CallLogs from "../models/call.logs";
import { AddressService } from "../services/address.service";
import { exportToExcel } from "../utils/exporter";
import { Response } from "express";
import { Sequelize } from "sequelize-typescript";
import Employee from "../models/employee";

export interface RowData {
    name?: string;
    company?: string;
    email?: string;
    phone?: string;
    value?: string;
    tags?: string;
    address?: string;
    city?: string;
    state?: string;
    country?: string;
    zipcode?: string;
    designation?: string;
    department?: string;
    website?: string;
    source?: string;
    lastContact?: string;
    assignedTo?: string;
    assignedBy?: string;
}

const logsService = new SystemLogsService();

export class LeadRepository extends BaseRepository<Lead> {
    private notificationService: NotificationService;
    private addressService = new AddressService();
    constructor() {
        super();
        this.notificationService = new NotificationService();
        this.addressService = new AddressService();
    }

    async show(id: number): Promise<Lead | any> {
        try {
            const result = await Lead.findByPk(id,
                {
                    include: [
                        { model: User, as: 'assignedTo', attributes: ['id', 'name'] },
                        { model: User, as: 'assignedBy', attributes: ['id', 'name'] },
                        { model: User, as: 'fvAssignedTo', attributes: ['id', 'name'] },
                        { model: User, as: 'fvAssignedBy', attributes: ['id', 'name'] },
                        { model: User, as: 'createdBy', attributes: ['id', 'name'] },
                        { model: Product, as: 'products', attributes: ['id', 'name', 'quantity'] },
                    ]
                });
            if (!result) {
                return false;
            }

            return result;
        } catch (error: Error | any) {
            log.error("Error in fetching leads", error);
            throw new Error(error.message);
        }
    }
    async create(data: any): Promise<Lead> {
        try {
            const userId = data.user?.id;
            const products = data.products || [];
            const lead = await Lead.create({ ...data }, { hooks: true, individualHooks: true, userId });
            for (const p of products) {
                await lead.$add('products', p.product_id, {
                    through: { quantity: p.quantity },
                });
            }
            return lead;
        } catch (error: Error | any) {
            log.error("Error in creating leads", error);
            throw new Error(error.message);
        }
    }

    async update(id: number, data: any): Promise<Lead | any> {
        try {
            const lead = await Lead.findByPk(id);
            const products = data.products || [];

            if (!lead) {
                return false;
            }
            if (data.status === 'quotation-shared') {
                await this.createCustomerFromLead(lead, data);
            }
            await lead.update(data);
            await lead.$set('products', []);
            for (const p of products) {
                await lead.$add('products', p.product_id, {
                    through: { quantity: p.quantity },
                });
            }
            return this.show(id);
        } catch (error: Error | any) {
            log.error("Error in updating leads", error);
            throw new Error(error.message);
        }
    }
    async delete(id: number): Promise<number | any> {
        try {
            const result = await Lead.findByPk(id);
            if (!result) {
                return false;
            }
            return await Lead.destroy({ where: { id } });
        } catch (error: Error | any) {
            log.error("Error in deleting leads", error);
            throw new Error(error.message);
        }
    }
    async uploadFile(data: any): Promise<any> {
        try {
            const workbook = xlsx.read(data.buffer, { type: "buffer" });
            const sheetName = workbook.SheetNames[0];
            const sheetData = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);
            const leadData = sheetData.map((row: any) => {
                return {
                    name: row["Name"] || row['name'] || null,
                    company: row["Company"] || row['company'] || null,
                    company_type: row["Company Type"] || row['company_type'] || null,
                    email: row["Email"] || row['email'] || null,
                    phone: row["Phone"] || row['phone'] || null,
                    value: row["Value"] || row['value'] || null,
                    tags: row["Tags"] || row['tags'] || null,
                    source: row["Source"] || row['source'] || null,
                    address: row["Address"] || row['address'] || null,
                    city: row["City"] || row['city'] || null,
                    state: row["State"] || row['state'] || null,
                    country: row["Country"] || row['country'] || null,
                    zipcode: row["Zipcode"] || row['zipcode'] || null,
                    department: row["Department"] || row['department'] || null,
                    designation: row["Designation"] || row['designation'] || null,
                    website: row["Website"] || row['website'] || null,
                    lastContact: row["Last Contact"] || row['last_contact'] || null,
                };
            });
            const result = await Lead.bulkCreate(leadData as unknown as Lead[], { validate: true });
            return result;
        } catch (error: Error | any) {
            log.error("Error in uploading excel file in leads", error);
            throw new Error(error.message);
        }
    }

    public async findAll(attributes: any): Promise<{ totalRecords: number; filteredRecords: number; leads: any[] } | any> {
        try {
            const { search = '', limit = LIMIT, offset = OFFSET, sortBy = SORT_BY, sortOrder = SORT_ORDER, filters = {}, user, groupBy } = attributes;
            const pageLimit = parseInt(limit) || LIMIT;
            const pageOffset = parseInt(offset) || OFFSET;
            const includeClause = [
                { model: User, as: 'assignedTo', attributes: ['id', 'name'] },
                { model: User, as: 'assignedBy', attributes: ['id', 'name'] },
                { model: User, as: 'fvAssignedTo', attributes: ['id', 'name'] },
                { model: User, as: 'fvAssignedBy', attributes: ['id', 'name'] },
                { model: User, as: 'createdBy', attributes: ['id', 'name'], required: false },
                { model: Product, as: 'products', attributes: ['id', 'name', 'quantity'] },

            ];
            const allIncludeClause: Includeable[] = [
                ...includeClause,
                {
                    model: CallLogs,
                    as: 'callLogs',
                    attributes: ['id', 'type', 'type_id', 'rescheduled_at'],
                    separate: true,
                    limit: 1,
                    order: [['rescheduled_at', 'DESC']],
                }
            ]

            let whereClause: any = search
                ? {
                    [Op.or]: [
                        { name: { [Op.like]: `%${search}%` } },
                        { email: { [Op.like]: `%${search}%` } },
                        { phone: { [Op.like]: `%${search}%` } },
                        { company: { [Op.like]: `%${search}%` } },
                        { value: { [Op.like]: `%${search}%` } },
                        { department: { [Op.like]: `%${search}%` } },
                        { designation: { [Op.like]: `%${search}%` } },
                        { website: { [Op.like]: `%${search}%` } },
                        { address: { [Op.like]: `%${search}%` } },
                        { zipcode: { [Op.like]: `%${search}%` } },
                        { city: { [Op.like]: `%${search}%` } },
                        { state: { [Op.like]: `%${search}%` } },
                        { country: { [Op.like]: `%${search}%` } },
                        { tags: { [Op.like]: `%${search}%` } },
                        { source: { [Op.like]: `%${search}%` } },
                        { status: { [Op.like]: `%${search}%` } },
                        { '$assignedTo.name$': { [Op.like]: `%${search}%` } },
                        { '$assignedBy.name$': { [Op.like]: `%${search}%` } },
                        { '$createdBy.name$': { [Op.like]: `%${search}%` } },
                        { '$products.name$': { [Op.like]: `%${search}%` } }
                    ],
                }
                : {};
            if (!user?.is_super_admin && !hasPermission(user?.modules, 'lead', 'read') && !hasRolePermission(user?.roles, 'lead', 'read')) {
                whereClause = {
                    [Op.or]: [
                        { assigned_to: user?.id },
                        { fv_assigned_to: user?.id },
                        { created_by: user?.id },
                    ],
                };
            }
            if (filters) {
                applyFilters(filters, whereClause, LeadAllowedFields);
            }
            // if (filters['start_date'] && filters['end_date']) {
            //     whereClause.createdAt = {
            //         [Op.between]: [new Date(filters['start_date']), new Date(filters['end_date'])],
            //     };
            // }
            if (filters && filters['start_date'] && filters['end_date']) {
                applyDateRangeFilter(filters, 'start_date', 'end_date', 'createdAt', whereClause);
            }

            const pagedLeads = await Lead.findAll({
                where: whereClause,
                order: [[sortBy, sortOrder]],
                limit: pageLimit,
                offset: pageOffset,
                attributes: ['id'],
            });
            const leadIds = pagedLeads.map(l => l.id);

            const totalRecords = await Lead.count();
            const filteredRecords = await Lead.count({ where: whereClause, include: includeClause, distinct: true });
            const totalPages = Math.ceil(filteredRecords / limit);
            const currentPage = offset / limit + 1;

            const leadsWithAssociations = await Lead.findAll({
                where: { ...whereClause, id: leadIds },
                include: allIncludeClause,
                order: [[sortBy, sortOrder]],
            });

            return {
                totalRecords,
                filteredRecords,
                totalPages,
                currentPage,
                perPage: limit,
                hasNextPage: currentPage < totalPages,
                hasPrevPage: currentPage > 1,
                leads: groupBy === 'status' ? await this.groupByStatusLeads(leadsWithAssociations) : leadsWithAssociations,
            };

        } catch (error: any) {
            log.error("Error in fetching leads table", error);
            throw new Error(error.message);
        }
    }

    public async assignLeadToUser(leadId: number, data: any) {
        try {
            const lead = await Lead.findByPk(leadId);
            if (!lead) {
                return false;
            }
            const actionedBy = data.user.id;
            data.assigned_by = actionedBy;
            const assignToIds = data.assigned_to;
            for (const userId of assignToIds) {
                await this.notificationService.create({
                    triggered_by: actionedBy,
                    actioned_by: actionedBy,
                    user_id: userId,
                    title: 'Lead Assignment',
                    ipAddress: data.ipAddress,
                    userAgent: data.userAgent,
                    message: `has assigned a lead to you`
                });
            }
            return await lead.update(data);
        } catch (error: any) {
            log.error("Error in assigning lead to user", error);
            throw new Error(error.message);
        }
    }

    /**
     * Assigns a lead to a user for field visit.
     * @param leadId - The ID of the lead to be assigned.
     * @param data - The data containing user information and assignment details.
     * @returns The updated lead object or false if the lead does not exist.
     * @throws Error if there is an issue during the assignment process.
     */
    public async leadFvAssignTouser(leadId: number, data: any) {
        try {
            const lead = await Lead.findByPk(leadId);
            if (!lead) {
                return false;
            }
            const actionedBy = data.user.id;
            data.fv_assigned_by = actionedBy;
            await this.notificationService.create({
                triggered_by: actionedBy,
                actioned_by: actionedBy,
                user_id: data.fv_assigned_to,
                title: 'Lead Field Visit Assignment',
                ipAddress: data.ipAddress,
                userAgent: data.userAgent,
                message: `has field visit assigned a lead to you`
            });
            return await lead.update(data);
        } catch (error: any) {
            log.error("Error in field visit assigning lead to user", error);
            throw new Error(error.message);
        }
    }

    public async changeStatus(id: number, data: any) {
        try {
            const lead = await Lead.findByPk(id);
            if (!lead) return false;

            const { status } = data;

            if (status === 'quotation-shared') {
                // const existingCustomer = await Customer.findOne({ where: { company: lead.company, official_email: lead.email } });

                // if (!existingCustomer) {
                //     const newCustomer = await Customer.create({
                //         company: lead.company,
                //         official_email: lead.email ?? null,
                //         phone: lead.phone ?? null,
                //         website: lead.website ?? null,
                //         address: lead.address ?? null,
                //         city: lead.city ?? null,
                //         state: lead.state ?? null,
                //         country: lead.country ?? null,
                //         zipcode: lead.zipcode ?? null,
                //         source: lead.source ?? null,
                //         currency: 'INR',
                //         industry_type: 'other',
                //         employee_count: lead.employee_count || "0",
                //         created_by: data.user.id,
                //     });
                //     const existsBillingAddress = await this.addressService.addressByCustomerId('billing', newCustomer.id);
                //     if (!existsBillingAddress) {
                //         const billingAddressData = {
                //             address: lead.address || '',
                //             city: lead.city || '',
                //             state: lead.state || '',
                //             country: lead.country || '',
                //             zipcode: lead.zipcode || '',
                //             customer_id: newCustomer.id
                //         };
                //         const billingAddress = await this.addressService.create('billing', billingAddressData);
                //         if (!billingAddress) throw new Error("Billing address not created");
                //     }

                //     await logsService.create({
                //         actioned_by: user.id,
                //         type: 'customer',
                //         type_id: newCustomer.id,
                //         action: ACTION.CONVERT,
                //         data: lead.toJSON() || {},
                //         ip_address: ipAddress,
                //         user_agent: userAgent,
                //         message: 'Customer converted from lead successfully.'
                //     });
                // }
                await this.createCustomerFromLead(lead, data);
            }

            await lead.update(data);
            return this.show(id);
        } catch (error: any) {
            log.error("Error in changing lead status", error);
            throw new Error(error.message);
        }
    }

    public getList = async () => {
        try {
            return await Lead.findAll({
                attributes: ['id', 'name', 'email']
            });
        } catch (error: any) {
            log.error("Error in fetching leads list", error);
            throw new Error(error.message);
        }
    }

    public export = async (data: any, res: Response) => {
        try {
            const { start_date, end_date, type } = data;
            const leads = await Lead.findAll({
                where: {
                    createdAt: {
                        [Op.between]: [new Date(start_date), new Date(end_date)],
                    },
                },
                include: [
                    { model: User, as: 'assignedTo', attributes: ['id', 'name'] },
                    { model: User, as: 'assignedBy', attributes: ['id', 'name'] },
                    { model: User, as: 'createdBy', attributes: ['id', 'name'] },
                    { model: Product, as: 'product', attributes: ['id', 'name'] },
                ]
            });

            const columns = [
                { header: 'ID', key: 'id', width: 10 },
                { header: 'Product ID', key: 'product_id', width: 12 },
                { header: 'Name', key: 'name', width: 20 },
                { header: 'Company', key: 'company', width: 20 },
                { header: 'Company Type', key: 'company_type', width: 15 },
                { header: 'Email', key: 'email', width: 25 },
                { header: 'Phone', key: 'phone', width: 15 },
                { header: 'Designation', key: 'designation', width: 15 },
                { header: 'Department', key: 'department', width: 15 },
                { header: 'Website', key: 'website', width: 20 },
                { header: 'Address', key: 'address', width: 25 },
                { header: 'Zipcode', key: 'zipcode', width: 10 },
                { header: 'City', key: 'city', width: 15 },
                { header: 'State', key: 'state', width: 15 },
                { header: 'Country', key: 'country', width: 15 },
                { header: 'Value', key: 'value', width: 12 },
                { header: 'Tags', key: 'tags', width: 20 },
                { header: 'Status', key: 'status', width: 15 },
                { header: 'Source', key: 'source', width: 15 },
                { header: 'Assigned To', key: 'assigned_to', width: 12 },
                { header: 'Assigned By', key: 'assigned_by', width: 12 },
                { header: 'Created By', key: 'created_by', width: 12 },
                { header: 'Last Contact', key: 'lastContact', width: 20 },
                { header: 'Employee Count', key: 'employee_count', width: 15 },
            ];

            const now = new Date();
            const formattedDate = now.toISOString().replace(/[:.]/g, '-').slice(0, 19); // e.g., "2025-06-17T12-32-10"
            const filename = `leads_export_${formattedDate}.xlsx`;

            if (type === 'xlsx') {
                const data = leads.map((lead) => lead.toJSON());
                await exportToExcel(data, columns, res, 'Leads', filename);
            }

        } catch (error: any) {
            log.error("Error in exporting leads", error);
            throw new Error(error.message);
        }
    }

    private async groupByStatusLeads(leads: Lead[]) {
        const groupedLeads = leads.reduce((acc: any, lead) => {
            const status = lead.status;
            if (!acc[status]) {
                acc[status] = [];
            }
            acc[status].push(lead);
            return acc;
        }, {});
        return groupedLeads;
    }

    public getCompanies = async (params: any): Promise<any> => {
        try {
            const { search = '', limit, offset, sortBy = 'company', sortOrder = SORT_ORDER } = params;
            const whereClause: any = search
                ? {
                    company: { [Op.like]: `%${search}%` }
                }
                : {};


            const leadCompanies = await Lead.findAll({
                attributes: [[Sequelize.fn('DISTINCT', Sequelize.col('company')), 'company']],
                where: whereClause,
                order: [[sortBy, sortOrder]],
                limit,
                offset
            });

            let companies = leadCompanies.map((item: any) => ({ company: item.company }));

            // If no companies found in Profiling, fetch from Customer
            if (!companies || companies.length === 0) {
                const customers = await Customer.findAll({
                    attributes: ['company'],
                    where: whereClause,
                    order: [[sortBy, sortOrder]],
                    limit,
                    offset
                });
                companies = customers.map((customer: any) => ({ company: customer.company }));
            }

            return companies;
        } catch (error: any) {
            log.error("Error in getCompanies:", error);
            throw new Error(error.message);
        }
    }

    private async createCustomerFromLead(lead: Lead, data: any): Promise<Customer | null> {
        const { user, ipAddress, userAgent } = data;

        const existingCustomer = await Customer.findOne({
            where: {
                company: lead.company,
                official_email: lead.email
            }
        });

        if (existingCustomer) return null;

        const newCustomer = await Customer.create({
            company: lead.company,
            official_email: lead.email ?? null,
            phone: lead.phone ?? null,
            website: lead.website ?? null,
            address: lead.address ?? null,
            city: lead.city ?? null,
            state: lead.state ?? null,
            country: lead.country ?? null,
            zipcode: lead.zipcode ?? null,
            source: lead.source ?? null,
            currency: 'INR',
            industry_type: 'other',
            employee_count: lead.employee_count || "0",
            created_by: user.id,
        });

        if (newCustomer) {
            await Employee.create({
                customer_id: newCustomer.id,
                first_name: lead.name || '',
                email: lead.email || '',
                phone: lead.phone || '',
            });
        }

        const existsBillingAddress = await this.addressService.addressByCustomerId('billing', newCustomer.id);

        if (!existsBillingAddress) {
            const billingAddressData = {
                address: lead.address || '',
                city: lead.city || '',
                state: lead.state || '',
                country: lead.country || '',
                zipcode: lead.zipcode || '',
                customer_id: newCustomer.id
            };
            const billingAddress = await this.addressService.create('billing', billingAddressData);
            if (!billingAddress) throw new Error("Billing address not created");
        }

        await logsService.create({
            actioned_by: user.id,
            type: 'customer',
            type_id: newCustomer.id,
            action: ACTION.CONVERT,
            data: lead.toJSON() || {},
            ip_address: ipAddress,
            user_agent: userAgent,
            message: 'Customer converted from lead successfully.'
        });

        return newCustomer;
    }

}