import { LeadRepository } from "../repositories/lead.repository";

export class LeadService {

    constructor( private leadRepository: LeadRepository) {}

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

}