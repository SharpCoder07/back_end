import { SystemLogsRepository } from "../repositories/system.logs.repository";
import SystemLogs from "../models/system.logs";

export class SystemLogsService {
    protected systemLogsRepository: SystemLogsRepository;
    constructor() {
        this.systemLogsRepository = new SystemLogsRepository();
    }

    public async index(): Promise<SystemLogs> {
        try {
            return await this.systemLogsRepository.index();
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
    public async create(data: any): Promise<SystemLogs> {
        try {
            return await this.systemLogsRepository.create(data);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async update(id:number, data: any): Promise<SystemLogs> {
        try {
            return await this.systemLogsRepository.update(id, data);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
    public async show(id: number): Promise<SystemLogs> {
        try {
            return await this.systemLogsRepository.show(id);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
    public async destroy(id: number): Promise<SystemLogs> {
        try {
            return await this.systemLogsRepository.destroy(id);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
    public async systemLogsTable(): Promise<SystemLogs> {
        try {
            return await this.systemLogsRepository.systemLogsTable();
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

}