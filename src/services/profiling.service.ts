import { ProfilingRepository } from "../repositories/profiling.repository";
import { Op } from 'sequelize';
import Profiling from "../models/profiling";
export class ProfilingService {

    constructor(protected repository: ProfilingRepository) { }

    public async index() {
        return await this.repository.index();

    }
    public async show(id: number) {
        return await this.repository.show(id);

    }
    public async create(data: any) {
        return await this.repository.create(data);
    }
    public async update(id: number, data: any) {
        return await this.repository.update(id, data);

    }
    public async delete(id: number) {
        return await this.repository.delete(id);

    }
    public async uploadFile(filePath: string) {
        return await this.repository.uploadFile(filePath);

    }
    public async getProfilingTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string) {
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
    public async changeStatus(id: number, status: boolean) {
        try {
            const result = Profiling.update({ status }, { where: { id } });
            return result;
        } catch (error) {
            throw new Error(`Error updating profiling data: ${error.message}`);
        }
    }

}