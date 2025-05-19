import { SystemLogsRepository } from "../repositories/system.logs.repository";
import SystemLogs from "../models/system.logs";
import { log } from "../config/logger.config";

export class SystemLogsService {
    protected systemLogsRepository: SystemLogsRepository;
    constructor() {
        this.systemLogsRepository = new SystemLogsRepository();
    }
    public async create(data: any): Promise<SystemLogs> {
        try {
            return await this.systemLogsRepository.create(data);
        } catch (error: Error | any) {
            log.error("Error in creating system logs", error);
            throw new Error(error.message);
        }
    }

    public async update(id:number, data: any): Promise<SystemLogs> {
        try {
            return await this.systemLogsRepository.update(id, data);
        } catch (error: Error | any) {
            log.error("Error in updating system logs", error);
            throw new Error(error.message);
        }
    }
    public async show(id: number): Promise<SystemLogs> {
        try {
            return await this.systemLogsRepository.show(id);
        } catch (error: Error | any) {
            log.error("Error in fetching system logs", error);
            throw new Error(error.message);
        }
    }
    public async destroy(id: number): Promise<SystemLogs> {
        try {
            return await this.systemLogsRepository.destroy(id);
        } catch (error: Error | any) {
            log.error("Error in deleting system logs", error);
            throw new Error(error.message);
        }
    }
    public async findAll(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any): Promise<SystemLogs> {
        try {
            return await this.systemLogsRepository.findAll(search, limit, offset, sortBy, sortOrder, filters);
        } catch (error: Error | any) {
            log.error("Error in fetching system logs", error);
            throw new Error(error.message);
        }
    }

    public async findByTypeAndTypeId(type: string, id: number): Promise<SystemLogs> {
        try {
            return await this.systemLogsRepository.findByTypeAndTypeId(type, id);
        } catch (error: Error | any) {
            log.error("Error in fetching system logs", error);
            throw new Error(error.message);
        }
    }

}