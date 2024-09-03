import { ProfilingRepository } from "../repositories/profiling.repository";
import { Op } from 'sequelize';
import Profiling from "../models/profiling";
export class ProfilingService {

    constructor(protected repository: ProfilingRepository) {}

    async index() {
       try {
        const result = await this.repository.index();
        return result;
       } catch (error) {
           throw new Error(`Error fetching profiling data: ${error.message}`);


       }
    }
    async show(id: number) {
        try {
            const result = await this.repository.show(id);
            return result;
        } catch (error) {
            throw new Error(`Error fetching profiling data: ${error.message}`);
        }
    }
    async create(data: any) {
        try {
            return await this.repository.create(data);
        } catch (error) {
            throw new Error(`Error creating profiling data: ${error.message}`);

        }
    }
    async update(id: number, data: any) {
        try {
            return await this.repository.update(id, data);
        } catch (error: Error | any) {
           throw new Error(`Error updating profiling data: ${error.message}`);

        }
    }
    async delete(id: number) {
        try {
            return await this.repository.delete(id);
        } catch (error) {
            throw new Error(`Error deleting profiling data: ${error.message}`);

        }
    }
    async uploadFile(filePath: string) {
        try {
            return await this.repository.uploadFile(filePath);
        } catch (error) {
            throw new Error(`Error uploading profiling data: ${error.message}`);
        }
    }
    async getProfilingTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string) {
        try {
            const order: [string, string][] = sortBy ? [[sortBy, sortOrder || 'ASC']] : [['id', 'ASC']];

            const whereClause = search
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
                    ],
                }
                : {};
    
            const totalRecords = await Profiling.count();

            const filteredRecords = await Profiling.count({ where: whereClause });
    
            const data = await Profiling.findAll({
                where: whereClause,
                order,
                limit,
                offset,
                attributes: { exclude: ['created_at', 'updated_at', 'deleted_at'] },
            });
    
            return {
                totalRecords,
                filteredRecords,
                data,
            };
        } catch (error) {
            throw new Error(`Error fetching profiling data: ${error.message}`);
        }
    }
    async changeStatus(id: number, status: boolean) {
        try {
           const result  = Profiling.update({ status }, { where: { id } });
           return result;
        } catch (error) {
            throw new Error(`Error updating profiling data: ${error.message}`);
        }
    }
    
}