import { ProfilingRepository } from "../repositories/profiling.repository";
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
    public async getProfilingTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) {
        return await this.repository.profilingTable(search, limit, offset, sortBy, sortOrder, filters);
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