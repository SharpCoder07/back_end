import Customer from '../models/customer';
import { BaseRepository } from './base/base.repository';
import * as xlsx from 'xlsx';
import * as fs from 'fs';
import * as path from 'path';


export class CustomerRepository extends BaseRepository<Customer> {

    public async index(): Promise<Customer[]> {
        try {
            return await Customer.findAll();
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }
    public async show(id: number): Promise<Customer> {
        try {
            return await Customer.findByPk(id);
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async create(data: any): Promise<Customer> {
        try {
            return await Customer.create({ ...data });
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async update(id: number, data: Customer): Promise<Customer> {
        try {
            const customer = await Customer.findByPk(id);
            if (!customer) {
                throw new Error('Customer not found');
            }
            return await customer.update(data);
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async delete(id: number): Promise<Customer> {
        try {
            const customer = await Customer.findByPk(id);
            if (!customer) {
                throw new Error('Customer not found');
            }
            await customer.destroy();
            return customer;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }
    async uploadFile(filePath: string): Promise<any> {
        try {
            const absolutePath = path.resolve(filePath);
            if (!fs.existsSync(absolutePath)) {
                throw new Error(`File not found: ${absolutePath}`);
            }

            const workbook = xlsx.readFile(absolutePath);
            const sheetName = workbook.SheetNames[0];
            const sheet = workbook.Sheets[sheetName];
            const rawData = xlsx.utils.sheet_to_json(sheet, { header: 1 });
            const headers = rawData[0] as any[];
            const data = rawData.slice(1).map(row => {
                const obj = {};
                for (let i = 0; i < headers.length; i++) {
                    obj[headers[i]] = row[i];
                }
                return obj;
            });
            await Customer.bulkCreate(data as any);
            return data;
        } catch (error) {
            throw new Error(`Error uploading excel file: ${error.message}`);
        }
    }

}
