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

    async update(id:  | any, data: any) {
        return await this.leadRepository.update(id, data);
    }

    async delete(id: number | any) {
        return await this.leadRepository.delete(id);
    }
    async uploadFile(filePath: string) {
        return await this.leadRepository.uploadFile(filePath);
    }
    async getLeadTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) {
       return await this.leadRepository.leadTable(search, limit, offset, sortBy, sortOrder,filters );
    }
}