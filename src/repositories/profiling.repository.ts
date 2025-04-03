import { Profiling } from "../models/profiling";
import { BaseRepository } from "./base/base.repository";
import * as xlsx from 'xlsx';
import * as fs from 'fs';
import * as path from 'path';
import { Op } from 'sequelize';
import { applyFilters } from "../utils/filters.helper";
import { log } from "../config/logger.config";
import User from "../models/user";
import Product from "../models/product";
import { Lead } from "../models/lead";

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
    product_name?: string;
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
                    }, {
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
            return await Profiling.update(data, { where: { id: id } });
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
    async uploadFile(filePath: string, requestData:any): Promise<any> {
        try {
            const absolutePath = path.resolve(filePath,);
            if (!fs.existsSync(absolutePath)) {
                throw new Error(`File not found: ${absolutePath}`);
            }

            const workbook = xlsx.readFile(absolutePath);
            const sheetName = workbook.SheetNames[0];
            const sheet = workbook.Sheets[sheetName];
            const rawData = xlsx.utils.sheet_to_json(sheet, { header: 1 });
            const data: RowData[] = (rawData as any[][]).slice(1).map(row => ({
                name: row[0] as string,
                email: row[1] as string,
                phone: row[2] as string,
                mobile_no: row[3] as string,
                address: row[4] as string,
                city: row[5] as string,
                state: row[6] as string,
                country: row[7] as string,
                company: row[8] as string,
                department: row[9] as string,
                designation: row[10] as string,
                source: row[11] as string || requestData?.source,
                product_name: row[12] as string,
                zipcode: row[13] as string,
                status: requestData?.status,
            }));

            await Profiling.bulkCreate(data as any);
            return data;
        } catch (error:any) {
            log.error("Error in uploading excel file in Profiling", error);
            throw new Error(error.message);
        }
    }
    public async findAll(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any, type: string) {
        try {
            const order: [string, string][] = sortBy ? [[sortBy, sortOrder || 'ASC']] : [['id', 'ASC']];

            const whereClause: any = search
                ? {
                    [Op.or]: [
                        { name: { [Op.like]: `%${search}%` } },
                        { email: { [Op.like]: `%${search}%` } },
                        { phone_no: { [Op.like]: `%${search}%` } },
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
                        { product_name: { [Op.like]: `%${search}%` } },
                    ],
                }
                : {};
            if (type === 'verified') {
                whereClause.status = 'verified';
            }
            if (filters) {
                const allowedFilters = ['name', 'email', 'phone', 'company', 'value', 'city', 'state', 'country', 'address', 'zipcode', 'description', 'tags', 'source', 'status'];
                applyFilters(filters, whereClause, allowedFilters);
            }
            const totalRecords = await Profiling.count();

            const filteredRecords = await Profiling.count({ where: whereClause, include: [{ model: User, as: 'assignedTo', attributes: ['id', 'name'] }] });

            const data = await Profiling.findAll({
                where: whereClause,
                order,
                limit,
                offset,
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
                        model: Product,
                        as: 'product',
                        attributes: ['id', 'name']
                    },
                ]
            });
            

            return {
                totalRecords,
                filteredRecords,
                data,
            };
        } catch (error:any) {
            log.error('Fetch Profiling Table Error:', error);
            throw new Error(error.message);
        }
    }
    public async changeStatus(id: number, status: string) {
        try {
            const result = await Profiling.findByPk(id);
            if (!result) return null;
            if (result.status === "verified") return "alreadyVerified";
            // if (status === "convert") {
            //     await this.convertToLead(result);
            // }
            return await result.update({ status: status });
        } catch (error:any) {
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
        } catch (error:any) {
            log.error('Assign Profiling To User Error:', error);
            throw new Error(error.message);
        }
    }
    private  convertToLead = async(data:any) => {
        try {
            const lead = await Lead.create(data);
            return lead;
        } catch (error:any) {
            log.error('Convert To Lead Error:', error);
            throw new Error(error.message);
        }

    }
}