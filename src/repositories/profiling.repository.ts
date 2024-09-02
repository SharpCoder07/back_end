import Profiling from "../models/profiling";
import { BaseRepository } from "./base/base.repository";
import * as xlsx from 'xlsx';
import * as fs from 'fs';
import * as path from 'path';
import { Op } from 'sequelize';
export interface RowData {
    name?: string;
    email?: string;
    phone_no?: string;
    mobile_no?: string;
    address?: string;
    city?: string;
    state?: string;
    country?: string;
    company?: string;
    department?: string;
    designation?: string;
    source?: string;
}
export class ProfilingRepository extends BaseRepository<Profiling> {
    async index(): Promise<Profiling[]> {
        try {
            return await Profiling.findAll();
        } catch (error: Error | any) {
            throw new Error(`Error fetching profiling data: ${error.message}`);
        }
    }
    async show(id: number): Promise<Profiling> {
        try {
            return await Profiling.findByPk(id);
        } catch (error: Error | any) {
            throw new Error(`Error fetching profiling data: ${error.message}`);
        }
    }

    async create(data: Profiling): Promise<Profiling> {
        try {
            return await Profiling.create({ ...data });
        } catch (error: Error | any) {
            throw new Error(`Error creating profiling data: ${error.message}`);
        }
    }

    async update(id: number, data: Profiling): Promise<Profiling> {
        try {
            const profiling = await Profiling.findByPk(id);
            if (!profiling) {
                throw new Error('Profiling not found');
            }
            return await profiling.update(data);
        } catch (error: Error | any) {
            throw new Error(`Error updating profiling data: ${error.message}`);
        }
    }

    async delete(id: number): Promise<Profiling> {
        try {
            const profiling = await Profiling.findByPk(id);
            if (!profiling) {
                throw new Error('Profiling not found');
            }
            await profiling.destroy();
            return profiling;
        } catch (error: Error | any) {
            throw new Error(`Error deleting profiling data: ${error.message}`);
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
            const data: RowData[] = (rawData as any[][]).slice(1).map(row => ({
                name: row[0] as string,
                email: row[1] as string,
                phone_no: row[2] as string,
                mobile_no: row[3] as string,
                address: row[4] as string,
                city: row[5] as string,
                state: row[6] as string,
                country: row[7] as string,
                company: row[8] as string,
                department: row[9] as string,
                designation: row[10] as string,
                source: row[11] as string,
            }));

            await Profiling.bulkCreate(data as any);
            return data;
        } catch (error) {
            throw new Error(`Error uploading excel file: ${error.message}`);
        }
    }

}