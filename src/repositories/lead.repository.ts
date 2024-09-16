import { BaseRepository } from "./base/base.repository";
import Lead from "../models/lead";
import * as xlsx from 'xlsx';
import * as fs from 'fs';
import * as path from 'path';
export interface RowData {
    name?: string;
    email?: string;
    phone?: string;
    company?: string;
    value?: string;
    tags?: string;
    status?: string;
    source?: string;
    address?: string;
    zipcode?: string;
    city?: string;
    state?: string;
    country?: string;
    description?: string;
    lastContact?: string;
}

export class LeadRepository extends BaseRepository<Lead> {

    async index(): Promise<Lead[]> {
        try {
            return await Lead.findAll();
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    async show(id: number): Promise<Lead> {
        try {
            const result = await Lead.findByPk(id);
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }
    async create(data: any): Promise<Lead> {
        try {
            return await Lead.create({ ...data });
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    async update(id: number, data: Lead) {
        try {
            const updatedLead = await Lead.update({ ...data }, { where: { id } });
            return await Lead.findByPk(id);
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    async delete(id: number): Promise<Lead> {
        try {
            const deletedLead = await Lead.findByPk(id);
            await Lead.destroy({ where: { id } });
            return deletedLead;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }
    async uploadFile(filePath: string) {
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
                name: row[0] as string,
                company: row[1] as string,
                email: row[2] as string,
                phone: row[3] as string,
                value: row[4] as string,
                tags: row[5] as string,
                source: row[6] as string,
                lastContact: row[7] as string,
            }));

            await Lead.bulkCreate(data as any);
            return data;
        } catch (error) {
            throw new Error(`Error uploading excel file: ${error.message}`);
        }
    }
}