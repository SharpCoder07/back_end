import Lead from "../models/lead";
import { LeadRepository } from "../repositories/lead.repository";
import { Op } from "sequelize";

export class LeadService {

    constructor(private leadRepository: LeadRepository) { }

    async index() {
        return await this.leadRepository.index();
    }

    async show(id: number) {
        return await this.leadRepository.show(id);
    }

    async create(data: any) {
        return await this.leadRepository.create(data);
    }

    async update(id: number, data: any) {
        return await this.leadRepository.update(id, data);
    }

    async delete(id: number) {
        return await this.leadRepository.delete(id);
    }
    async uploadFile(filePath: string) {
        return await this.leadRepository.uploadFile(filePath);
    }
    async getLeadTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string) {
        try {
            const order: [string, string][] = sortBy ? [[sortBy, sortOrder || 'ASC']] : [['id', 'ASC']];

            const whereClause = search
                ? {
                    [Op.or]: [
                        { name: { [Op.like]: `%${search}%` } },
                        { email: { [Op.like]: `%${search}%` } },
                        { phone: { [Op.like]: `%${search}%` } },
                        { company: { [Op.like]: `%${search}%` } },
                        { tags: { [Op.like]: `%${search}%` } },
                        { status: { [Op.like]: `%${search}%` } },
                        { source: { [Op.like]: `%${search}%` } },
                    ],
                }
                : {};

            const totalRecords = await Lead.count();

            const filteredRecords = await Lead.count({ where: whereClause });

            const leads = await Lead.findAll({
                where: whereClause,
                order,
                limit,
                offset,
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] },
            });

            return {
                totalRecords,
                filteredRecords,
                leads,
            };
        } catch (error) {
            throw new Error(`Error fetching profiling data: ${error.message}`);
        }
    }
}