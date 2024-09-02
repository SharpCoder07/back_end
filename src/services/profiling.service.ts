import { ProfilingRepository } from "../repositories/profiling.repository";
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
}