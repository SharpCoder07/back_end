import { Profiling } from "../models/profiling";
import { BaseRepository } from "./base/base.repository";
import * as xlsx from 'xlsx';
import { Includeable, Op } from 'sequelize';
import { applyFilters } from "../utils/filters.helper";
import { log } from "../config/logger.config";
import User from "../models/user";
import Product from "../models/product";
import { LIMIT, OFFSET, ProfilingAllowedFields, SORT_BY, SORT_ORDER } from "../utils/enum.data";
import { hasPermission, hasRolePermission } from "../utils/user.helper";
import CallLogs from "../models/call.logs";
import Customer from "../models/customer";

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
            });
            if (!result) {
                return false;
            }
            return result;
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
            await Profiling.update(data, { where: { id: id } });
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
                if (!row["Name"] && !row['name']) {
                    throw new Error("Name is required in excel file");
                }
                if (!row["Mobile No"] && !row['mobile_no']) {
                    throw new Error("Mobile No is required in excel file");
                }
                return {
                    name: row["Name"] || row['name'] || null,
                    email: row["Email"] || row['email'] || null,
                    phone: row["Phone"] || row['phone'] || null,
                    mobile_no: row["Mobile No"] || row['mobile_no'] || null,
                    address: row["Address"] || row['address'] || null,
                    city: row["City"] || row['city'] || null,
                    state: row["State"] || row['state'] || null,
                    country: row["Country"] || row['country'] || null,
                    zipcode: row["Zipcode"] || row['zipcode'] || null,
                    company: row["Company"] || row['company'] || null,
                    company_type: row["Company Type"] || row['company_type'] || null,
                    department: row["Department"] || row['department'] || null,
                    designation: row["Designation"] || row['designation'] || null,
                    source: row["Source"] || row['source'] || null,
                    industry_type: row["Industry Type"] || row['industry_type'] || "other",
                    employee_count: row["Employee Count"] || row['employee_count'] || null,
                    product_id: productMap[row["Product Name"] || row['product_name']] || null,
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
    public async findAll(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any, type: string, user?: any) {
        try {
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
                        { '$createdBy.name$': { [Op.like]: `%${search}%` } },
                        { '$product.name$': { [Op.like]: `%${search}%` } }
                    ],
                }
                : {};

            if (!user?.is_super_admin && !hasPermission(user?.modules || [], 'profiling', 'read') && !hasRolePermission(user?.roles || [], 'profiling', 'read')) {
                whereClause = { ...whereClause, assigned_to: user?.id };
            }
            if (type === 'verified') {
                whereClause.status = {
                    [Op.or]: ['verified', 'convert']
                };
            }
            if (filters) {
                applyFilters(filters, whereClause, ProfilingAllowedFields);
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
            const callLogsInclude: Includeable[] = [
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
            const totalRecords = await Profiling.count();

            const filteredRecords = await Profiling.count({ where: whereClause, include: includeClause });
            const totalPages = Math.ceil(filteredRecords / limit);
            const currentPage = offset / limit + 1;

            const data = await Profiling.findAll({
                where: whereClause,
                order: [[sortBy || SORT_BY, sortOrder || SORT_ORDER]],
                limit: limit || LIMIT,
                offset: offset || OFFSET,
                include: callLogsInclude
            });
            return {
                totalRecords,
                filteredRecords,
                totalPages,
                currentPage,
                perPage: limit,
                hasNextPage: currentPage < totalPages,
                hasPrevPage: currentPage > 1,
                data,
            };
        } catch (error: any) {
            log.error('Fetch Profiling Table Error:', error);
            throw new Error(error.message);
        }
    }
    public async changeStatus(id: number, status: string) {
        try {
            const result = await Profiling.findByPk(id);
            if (!result) return false;
            if (status === "verified") {
                const { name, email, phone, company } = result;
                if (!name || !email || !phone || !company) {
                    throw new Error("Name, Email, Phone, and Company is required to verify the profiling.");
                }
            }
            // if (status !== "convert") {
                return await result.update({ status: status });
            // }
            return result;
        } catch (error: any) {
            log.error('Change Status Profiling Error:', error);
            throw new Error(error.message);
        }
    }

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

    public async getCompanies(search: string, limit: number, offset: number, sortBy: string, sortOrder: string) {
        try {
            const whereClause: any = search
                ? {
                    company: { [Op.like]: `%${search}%` }
                }
                : {};

            const order: [string, string][] = sortBy ? [[sortBy, sortOrder || 'ASC']] : [['id', 'ASC']];

            const profilingCompanies = await Profiling.findAll({
                attributes: ['company'],
                where: whereClause,
                group: ['company'],
                order,
                limit,
                offset
            });

            let companies = profilingCompanies.map((item: any) => ({ company: item.company }));

            // If no companies found in Profiling, fetch from Customer
            if (!companies || companies.length === 0) {
                const customers = await Customer.findAll({
                    attributes: ['company'],
                    where: {
                        company: { [Op.like]: `%${search}%` }
                    },
                    group: ['company'],
                    order,
                    limit,
                    offset
                });
                companies = customers.map((customer: any) => ({ company: customer.company }));
            }

            return companies;
        } catch (error: any) {
            log.error('Get Companies Error:', error);
            throw new Error(error.message);
        }
    }
}