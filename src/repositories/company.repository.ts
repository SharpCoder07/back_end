import Company from '../models/company';
import * as xlsx from 'xlsx';
import * as fs from 'fs';
import * as path from 'path';
import { Op } from "sequelize";
import { BaseRepository } from "./base/base.repository";
import BillingAddress from '../models/billing.address';
import ShippingAddress from '../models/shipping.address';
import { log } from '../config/logger.config';
import { applyFilters } from '../utils/filters.helper';
export interface RowData {
    company: string,
    vatNumber: string,
    phone: string,
    currency: string,
    source: string,
    city: string,
    state: string,
    country: string,
    groups: string,
    address: string,
    zipcode: string,
}
export default class CompanyRepository extends BaseRepository<Company> {

    public async show(id: number): Promise<Company | any> {
        try {
            return await Company.findByPk(id, {
                include: [
                    { model: BillingAddress, as: 'billingAddresses' },
                    { model: ShippingAddress, as: 'shippingAddresses' },
                ]
            });
        } catch (error: Error | any) {
            log.error("Error in fetching company", error);
            throw new Error(error.message);
        }
    }
    public async create(data: any): Promise<Company> {
        try {
            return await Company.create({ ...data });
        } catch (error: Error | any) {
            log.error("Error in creating company", error);
            throw new Error(error.message);
        }
    }

    public async update(id: number, data: any): Promise<Company | any> {
        try {
            const company = await Company.update({ ...data }, { where: { id } });
            return await Company.findByPk(id);
        } catch (error: Error | any) {
            log.error("Error in updating company", error);
            throw new Error(error.message);
        }
    }

    async delete(id: number): Promise<number | any> {
        try {
            const company = await Company.destroy({ where: { id } });
            if (!company) {
               return false;
            }
            return company;
        } catch (error: Error | any) {
            log.error("Error in deleting company", error);
            throw new Error(error.message);
        }
    }
    public async uploadFile(filePath: string) {
        try {
            const absolutePath = path.resolve(filePath);
            if (!fs.existsSync(absolutePath)) {
                throw new Error(`File not found: ${absolutePath}`);
            }
            const workbook = xlsx.readFile(absolutePath);
            const sheetName = workbook.SheetNames[0];
            const sheet = workbook.Sheets[sheetName];
            const rawData = xlsx.utils.sheet_to_json(sheet, { header: 1 });
            const data: RowData[] = (rawData as any[][]).slice(1).map(row => ({
                company     : row[0] as string,
                vatNumber   : row[1] as string,
                phone       : row[2] as string,
                currency    : row[3] as string,
                source      : row[4] as string,
                city        : row[5] as string,
                state       : row[6] as string,
                country     : row[7] as string,
                groups      : row[8] as string,
                address     : row[9] as string,
                zipcode     : row[10] as string,
            }));

            await Company.bulkCreate(data as any);
            return data;
        } catch (error:any) {
            log.error("Error in uploading excel file", error);
            throw new Error(error.message);
        }
    }
    public async companyTable( search: string, sortBy: string, sortOrder: string, limit: number, offset: number, filters: any): Promise<Company[]> {
        try {
            const order: [string, string][] = sortBy ? [[sortBy, sortOrder || 'ASC']] : [['id', 'ASC']];

            const whereClause = search
                ? {
                    [Op.or]: [
                        { company: { [Op.like]: `%${search}%` } },
                        { vatNumber: { [Op.like]: `%${search}%` } },
                        { phone: { [Op.like]: `%${search}%` } },
                        { website: { [Op.like]: `%${search}%` } },
                        { groups: { [Op.like]: `%${search}%` } },
                        { currency: { [Op.like]: `%${search}%` } },
                        { address: { [Op.like]: `%${search}%` } },
                        { city: { [Op.like]: `%${search}%` } },
                        { state: { [Op.like]: `%${search}%` } },
                        { country: { [Op.like]: `%${search}%` } },
                        { source: { [Op.like]: `%${search}%` } },
                    ],
                }
                : {};
            if(filters) {
                const allowedFilters = ['company', 'vatNumber', 'phone', 'website', 'groups', 'currency', 'address', 'city', 'state', 'country', 'source', 'status'];
                applyFilters(filters, whereClause, allowedFilters);
            }
            const totalRecords = await Company.count();

            const filteredRecords = await Company.count({ where: whereClause });

            const company = await Company.findAll({
                where: whereClause,
                order,
                // limit,
                offset,
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] },
            });

            return {
                totalRecords,
                filteredRecords,
                company,
            } as any;
        } catch (error:any) {
            log.error("Error in fetching company", error);
            throw new Error(error.message);
        }
    }
    public async companyList(): Promise<Company[]> {
        try {
            return await Company.findAll({
                attributes:['id', 'company'] ,
            });
        } catch (error:any) {
            log.error("Error in fetching company", error);
            throw new Error(error.message);
        }
    }
}