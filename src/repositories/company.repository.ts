import Company from "../models/company";
import * as xlsx from 'xlsx';
import * as fs from 'fs';
import * as path from 'path';
import { Op } from "sequelize";
import { BaseRepository } from "./base/base.repository";
import BillingAddress from '../models/billing.address';
import ShippingAddress from '../models/shipping.address';
import { Department } from '../models/department';
import { Designation } from '../models/designation';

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
    public async index(): Promise<Company[]> {
        try {
            return await Company.findAll();
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async show(id: number): Promise<Company> {
        try {
            return await Company.findByPk(id, {
                include: [
                    { model: BillingAddress, as: 'billingAddresses' },
                    { model: ShippingAddress, as: 'shippingAddresses' },
                    { model: Department, as: 'departments' },
                    { model: Designation, as: 'designations' },
                ]
            });
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }
    public async create(data: Company): Promise<Company> {
        try {
            return await Company.create({ ...data });
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async update(id: number, data: Company): Promise<Company> {
        try {
            const company = await Company.findByPk(id);
            if (!company) {
                throw new Error("Company not found");
            }
            return await company.update(data);
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async delete(id: number): Promise<Company> {
        try {
            const company = await Company.findByPk(id);
            if (!company) {
              return company;
            }
            await company.destroy();
            return company;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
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
        } catch (error) {
            throw new Error(`${error.message}`);
        }
    }
    public async companyTable( search, sortBy, sortOrder, limit, offset): Promise<Company[]> {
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

            const totalRecords = await Company.count();

            const filteredRecords = await Company.count({ where: whereClause });

            const company = await Company.findAll({
                where: whereClause,
                order,
                limit,
                offset,
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] },
            });

            return {
                totalRecords,
                filteredRecords,
                company,
            } as any;
        } catch (error) {
            throw new Error(`${error.message}`);
        }
    }
}