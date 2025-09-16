import { Profiling } from "../models/profiling";
import { BaseRepository } from "./base/base.repository";
import * as xlsx from 'xlsx';
import { Includeable, Op } from 'sequelize';
import { applyDateRangeFilter, applyFilters } from "../utils/filters.helper";
import { log } from "../config/logger.config";
import User from "../models/user";
import Product from "../models/product";
import { ExtraProflingFields, LIMIT, OFFSET, ProfilingAllowedFields, SORT_BY, SORT_ORDER } from '../utils/enum.data';
import { hasPermission, hasRolePermission } from "../utils/user.helper";
import CallLogs from "../models/call.logs";
import Customer from "../models/customer";
import { Sequelize } from "sequelize-typescript";
import { Lead } from "../models/lead";
import { LeadService } from "../services/lead.service";
import { EntityTags } from "../models/entity.tag";
import { Tags } from "../models/tags";

export interface RowData {
    name?: string;
    email?: string;
    phone?: string;
    mobile_no?: string;
    address?: string;
    city?: string;
    state?: string;
    country?: string;
    company?: string;
    department?: string;
    designation?: string;
    source?: string;
    product_id?: string;
    zipcode?: string;
    status?: string;
}
export class ProfilingRepository extends BaseRepository<Profiling> {
    protected leadService: LeadService;
    constructor() {
        super();
        this.leadService = new LeadService();
    }
    async show(id: number): Promise<Profiling | any> {
        try {
            const result = await Profiling.findByPk(id, {
                include: [
                    {
                        model: User,
                        as: 'assignedTo',
                        attributes: ['id', 'name']
                    },
                    {
                        model: User,
                        as: 'assignedBy',
                        attributes: ['id', 'name']
                    }, {
                        model: User,
                        as: 'fvAssignedTo',
                        attributes: ['id', 'name']
                    },
                    {
                        model: User,
                        as: 'fvAssignedBy',
                        attributes: ['id', 'name']
                    },
                    {
                        model: User,
                        as: 'createdBy',
                        attributes: ['id', 'name']
                    },
                    {
                        model: Product,
                        as: 'product',
                        attributes: ['id', 'name']
                    },
                    {
                        model: EntityTags,
                        as: 'entityTags',
                        attributes: ['id'],
                        include: [{ model: Tags, as: 'tags', attributes: ['id', 'name'] }]
                    }
                ]
            });
            if (!result) {
                return false;
            }
            const profilingJson = result.toJSON() as any;
            profilingJson.tags = profilingJson.entityTags?.map((et: any) => et.tags.id).filter(Boolean);

            return profilingJson;
        } catch (error: Error | any) {
            log.error('Fetch Profiling Error:', error);
            throw new Error(error.message);
        }
    }

    async create(data: any): Promise<Profiling> {
        try {
            const userId = data.user?.id;
            return await Profiling.create(data, { hooks: true, individualHooks: true, userId });
        } catch (error: Error | any) {
            log.error('Create Profiling Error:', error);
            throw new Error(error.message);
        }
    }

    async update(id: number, data: Profiling): Promise<Profiling | any> {
        try {
            const profiling = await Profiling.findByPk(id);
            if (!profiling) {
                return false;
            }
            await profiling.update(data);
            return this.show(id);
        } catch (error: Error | any) {
            log.error('Update Profiling Error:', error);
            throw new Error(error.message);
        }
    }

    async delete(id: number): Promise<Profiling | any> {
        try {
            const profiling = await Profiling.findByPk(id);
            if (!profiling) {
                return false;
            }
            return await Profiling.destroy({ where: { id: id } });
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
    public async uploadFile(data: any, requestData: any): Promise<any> {
        try {
            const workbook = xlsx.read(data.buffer, { type: "buffer" });
            const sheetName = workbook.SheetNames[0];
            const sheetData = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);
            const productMap = await this.getProductMap();
            const profilingData = sheetData.map((row: any) => {
                const name = row['Name'] || row['name'] || '';
                const email = row['Email'] || row['email'] || '';
                const mobile_no = row['Mobile No'] || row['mobile_no'] || '';
                const phone = row['Phone'] || row['phone'] || '';
                const address = row['Address'] || row['address'] || '';
                const city = row['City'] || row['city'] || '';
                const state = row['State'] || row['state'] || '';
                const country = row['Country'] || row['country'] || '';
                const zipcode = row['Zipcode'] || row['zipcode'] || '';
                const company = row['Company'] || row['company'] || '';
                const company_type = row['Company Type'] || row['company_type'] || '';
                const department = row['Department'] || row['department'] || '';
                const designation = row['Designation'] || row['designation'] || '';
                const source = row['Source'] || row['source'] || '';
                const industry_type = row['Industry Type'] || row['industry_type'] || '';
                const employee_count = row['Employee Count'] || row['employee_count'] || '';
                const product_id = row['Product Name'] || row['product_name'] || null;
                return {
                    name: String(name).replace(/\s+/g, ' ').trim().substring(0, 100),
                    email: String(email).replace(/\s+/g, ' ').trim().substring(0, 255),
                    phone: String(phone).replace(/[^\d]/g, '').substring(0, 14),
                    mobile_no: String(mobile_no).replace(/[^\d]/g, '').substring(0, 14),
                    address: String(address).replace(/\s+/g, ' ').trim().substring(0, 255),
                    city: String(city).replace(/\s+/g, ' ').trim().substring(0, 50),
                    state: String(state).replace(/\s+/g, ' ').trim().substring(0, 50),
                    country: String(country).replace(/\s+/g, ' ').trim().substring(0, 50),
                    zipcode: String(zipcode).replace(/\s+/g, ' ').trim().substring(0, 10),
                    company: String(company).replace(/\s+/g, ' ').trim().substring(0, 255),
                    company_type: String(company_type).replace(/\s+/g, ' ').trim().substring(0, 20),
                    department: String(department).replace(/\s+/g, ' ').trim().substring(0, 100),
                    designation: String(designation).replace(/\s+/g, ' ').trim().substring(0, 100),
                    source: String(source).replace(/\s+/g, ' ').trim().substring(0, 30),
                    industry_type: String(industry_type).replace(/\s+/g, ' ').trim().substring(0, 200),
                    employee_count: String(employee_count).replace(/\s+/g, ' ').trim().substring(0, 15),
                    product_id: product_id,
                    status: requestData?.status,
                    created_by: requestData?.user?.id || null
                };
            });
            const result = await Profiling.bulkCreate(profilingData as unknown as Profiling[], { validate: true });
            return result;
        } catch (error: any) {
            log.error("Error in uploading excel file in Profiling", error);
            throw new Error(error);

        }
    }
    private getProductMap = async () => {
        try {
            const products = await Product.findAll({ attributes: ['id', 'name'] });
            const productMap = products.reduce((acc: any, product: any) => {
                acc[product.name] = product.id;
                return acc;
            }, {});
            return productMap;
        } catch (error: Error | any) {
            log.error("Error in getting product map", error);
            throw new Error(error.message);
        }
    }
    public async findAll(attributes: any): Promise<any> {
        try {
            const { search = '', limit = LIMIT, offset = OFFSET, sortBy = SORT_BY, sortOrder = SORT_ORDER, filters = {}, user, groupBy, type = '' } = attributes;
            const pageLimit = parseInt(limit) || LIMIT;
            const pageOffset = parseInt(offset) || OFFSET;
            let whereClause: any = search
                ? {
                    [Op.or]: [
                        { name: { [Op.like]: `%${search}%` } },
                        { email: { [Op.like]: `%${search}%` } },
                        { phone: { [Op.like]: `%${search}%` } },
                        { mobile_no: { [Op.like]: `%${search}%` } },
                        { address: { [Op.like]: `%${search}%` } },
                        { city: { [Op.like]: `%${search}%` } },
                        { state: { [Op.like]: `%${search}%` } },
                        { country: { [Op.like]: `%${search}%` } },
                        { company: { [Op.like]: `%${search}%` } },
                        { department: { [Op.like]: `%${search}%` } },
                        { designation: { [Op.like]: `%{search}%` } },
                        { source: { [Op.like]: `%${search}%` } },
                        { status: { [Op.like]: `%${search}%` } },
                        { '$assignedTo.name$': { [Op.like]: `%${search}%` } },
                        { '$assignedBy.name$': { [Op.like]: `%${search}%` } },
                        { '$fvAssignedTo.name$': { [Op.like]: `%${search}%` } },
                        { '$fvAssignedBy.name$': { [Op.like]: `%${search}%` } },
                        { '$createdBy.name$': { [Op.like]: `%${search}%` } },
                        { '$product.name$': { [Op.like]: `%${search}%` } }
                    ],
                }
                : {};

            if (!user?.is_super_admin && !hasPermission(user?.modules || [], 'profiling', 'read') && !hasRolePermission(user?.roles || [], 'profiling', 'read')) {
                whereClause = {
                    [Op.or]: [
                        { assigned_to: user?.id },
                        { fv_assigned_to: user?.id },
                        { created_by: user?.id },
                    ],
                };
            }
            if (type === 'verified') {
                whereClause.status = {
                    [Op.or]: ['verified', 'convert']
                };
            }
            if (filters) {
                applyFilters(filters, whereClause, ProfilingAllowedFields, ExtraProflingFields);
            }
            if (filters['start_date']) {
                const startDate = new Date(filters['start_date']);
                const endDate = new Date();
                // Ensure full end of the day is included
                endDate.setHours(23, 59, 59, 999);
                whereClause.createdAt = {
                    [Op.gte]: startDate,
                    [Op.lte]: endDate,
                };
            }
            if (filters['start_date'] && filters['end_date']) {
                applyDateRangeFilter(filters, 'start_date', 'end_date', 'createdAt', whereClause);
            }

            if (filters['assignment_status'] === 'assign') {
                whereClause.assigned_to = { [Op.ne]: null };
            }
            if (filters['assignment_status'] === 'unassign') {
                whereClause.assigned_to = { [Op.eq]: null };
            }

            const includeClause = [
                {
                    model: User,
                    as: 'assignedTo',
                    attributes: ['id', 'name']
                },
                {
                    model: User,
                    as: 'assignedBy',
                    attributes: ['id', 'name']
                }, {
                    model: User,
                    as: 'fvAssignedTo',
                    attributes: ['id', 'name']
                },
                {
                    model: User,
                    as: 'fvAssignedBy',
                    attributes: ['id', 'name']
                },
                {
                    model: User,
                    as: 'createdBy',
                    attributes: ['id', 'name']
                },
                {
                    model: Product,
                    as: 'product',
                    attributes: ['id', 'name']
                },
            ]

            const entityTagsInclude = {
                model: EntityTags,
                as: 'entityTags',
                attributes: ['id'],
                required: !!filters.tags, // only filter if tags are provided
                separate: !filters.tags,
                include: [
                    {
                        model: Tags,
                        as: 'tags',
                        attributes: ['id', 'name'],
                        where: filters.tags
                            ? {
                                id: {
                                    [Op.in]: Array.isArray(filters.tags)
                                        ? filters.tags
                                        : filters.tags.split(',').map((id: string) => id.trim())
                                }
                            }
                            : undefined
                    }
                ]
            };
            const callLogsInclude: Includeable[] = [
                ...includeClause,
                entityTagsInclude,
                {
                    model: CallLogs,
                    as: 'callLogs',
                    attributes: ['id', 'type', 'type_id', 'rescheduled_at'],
                    separate: true,
                    limit: 1,
                    order: [['rescheduled_at', 'DESC']],
                }
            ]
            const totalRecords = await Profiling.count();

            const filteredRecords = await Profiling.count({ where: whereClause, include: callLogsInclude });
            const totalPages = Math.ceil(filteredRecords / limit);
            const currentPage = offset / limit + 1;

            const data = await Profiling.findAll({
                where: whereClause,
                order: [[sortBy, sortOrder]],
                limit: pageLimit,
                offset: pageOffset,
                include: callLogsInclude,
                subQuery: false
            });
            return {
                totalRecords,
                filteredRecords,
                totalPages,
                currentPage,
                perPage: limit,
                hasNextPage: currentPage < totalPages,
                hasPrevPage: currentPage > 1,
                data: groupBy === 'status' ? await this.groupByStatus(data) : data,
            };
        } catch (error: any) {
            log.error('Fetch Profiling Table Error:', error);
            throw new Error(error.message);
        }
    }
    public async changeStatus(id: number, data?: any) {
        try {
            const { status } = data;
            const profiling = await Profiling.findByPk(id);
            if (!profiling) return false;

            // Rule 1: Validation for verifying
            if (status === "verified") {
                const { name, email, phone, company } = profiling;
                if (!name || !email || !phone || !company) {
                    throw new Error("Name, Email, Phone, and Company are required to verify the profiling.");
                }
            }

            // Rule 2 & 3: Only allow conversion if already verified and not converted before
            if (status === "convert") {
                if (profiling.status !== "verified") {
                    throw new Error("Only verified profiling can be converted to lead.");
                }

                // Check if already converted to lead
                const { name, email, phone, company } = profiling;
                const existingLead = await Lead.findOne({ where: { name, email, phone, company } });
                if (existingLead) {
                    throw new Error("This profiling has already been converted to a lead.");
                }
            }

            // Update status
            const updatedProfiling = await profiling.update({ status });

            // Rule 2 (continued): After successful status change to 'convert', handle lead creation
            if (status === "convert" && data) {
                await this.handleVerifiedStatus(updatedProfiling, data);
            }

            return updatedProfiling;

        } catch (error: any) {
            log.error('Change Status Profiling Error:', error);
            throw new Error(error.message || "Unable to change status.");
        }
    }

    private async handleVerifiedStatus(result: any, data: any) {
        const { name, email, phone, company } = result;

        const existLead = await Lead.findOne({
            where: { name, email, phone, company }
        });

        if (!existLead) {
            const leadData = {
                name: result.name,
                email: result.email,
                phone: result.phone,
                company: result.company,
                value: null,
                department: result.department,
                designation: result.designation,
                website: null,
                address: result.address,
                zipcode: result.zipcode,
                city: result.city,
                state: result.state,
                country: result.country,
                source: result.source,
                assigned_to: null,
                assigned_by: null,
                status: 'open',
                employee_count: result.employee_count || null,
                ipAddress: data.ipAddress,
                userAgent: data.userAgent,
                user: {
                    id: data.user.id
                }
            };
            await this.leadService.create(leadData);
        }
        return;

    }

    /**
     * Assigns a profiling record to a user.
     * @param id - The ID of the profiling record.
     * @param data - The data containing the user information and other details.
     * @returns The updated profiling record or false if not found.
     */
    public async assignProfilingToUser(id: number, data: any) {
        try {
            const result = await Profiling.findByPk(id);
            if (!result) return false;
            data.assigned_by = data.user.id;
            return await result.update(data);
        } catch (error: any) {
            log.error('Assign Profiling To User Error:', error);
            throw new Error(error.message);
        }
    }

    /**
     * Assigns a profiling record to a user for field visit.
     * @param id - The ID of the profiling record.
     * @param data - The data containing the user information and other details.
     * @returns The updated profiling record or false if not found.
     */
    public async fvAssignProfilingToUser(id: number, data: any) {
        try {
            const result = await Profiling.findByPk(id);
            if (!result) return false;
            data.fv_assigned_by = data.user.id;
            return await result.update(data);
        } catch (error: any) {
            log.error('Error in field visit assign in profiling:', error);
            throw new Error(error.message);
        }
    }
    public async getCompanies(params: any) {

        try {
            const { search = '', limit, offset, sortBy = 'company', sortOrder = SORT_ORDER } = params;
            const whereClause: any = search
                ? {
                    company: { [Op.like]: `%${search}%` }
                }
                : {};


            const profilingCompanies = await Profiling.findAll({
                attributes: [[Sequelize.fn('DISTINCT', Sequelize.col('company')), 'company']],
                where: whereClause,
                order: [[sortBy, sortOrder]],
                limit,
                offset
            });

            let companies = profilingCompanies.map((item: any) => ({ company: item.company }));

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
            log.error('Error in get companies:', error);
            throw new Error(error.message);
        }
    }

    private async groupByStatus(profilings: Profiling[]) {
        const groupedProfilings = profilings.reduce((acc: any, profiling) => {
            const status = profiling.status;
            if (!acc[status]) {
                acc[status] = [];
            }
            acc[status].push(profiling);
            return acc;
        }, {});
        return groupedProfilings;
    }
}