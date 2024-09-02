import   Profiling   from "../models/profiling";
import { BaseRepository } from "./base/base.repository";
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
            return await Profiling.create({...data});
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
    
}