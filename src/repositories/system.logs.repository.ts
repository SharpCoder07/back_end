import  SystemLogs  from "../models/system.logs";
import { BaseRepository } from "./base/base.repository";
import { log } from "../config/logger.config";

export class SystemLogsRepository extends BaseRepository<SystemLogs> {
    public async index(): Promise<SystemLogs | any> {
       try {
        const systemLogs = await SystemLogs.findAll();
        return systemLogs;
       } catch (error: Error | any) {
        log.error("Error in fetching system logs", error);
        throw new Error(error.message);
       }
    }

    public async create(data: any): Promise<SystemLogs | any> {
        try {
            const result = await SystemLogs.create(data);
            return result;
        } catch (error: Error | any) {
            log.error("Error in creating system logs", error);
            throw new Error(error.message);
        }
    }

    public async update(id:number, data: any): Promise<SystemLogs | any> {
        try {
            const result = await SystemLogs.update(data, { where: { id: id } });
            return result;
        } catch (error: Error | any) {
            log.error("Error in updating system logs", error);
            throw new Error(error.message);
        }
    }
    public async destroy(id: number): Promise<SystemLogs | any> {
        try {
            const result = await SystemLogs.destroy({ where: { id: id } });
            return result;
        } catch (error: Error | any) {
            log.error("Error in deleting system logs", error);
            throw new Error(error.message);
        }
    }

    public async show(id: number): Promise<SystemLogs | any> {
        try {
            const result = await SystemLogs.findByPk(id);
            return result;
        } catch (error: Error | any) {
            log.error("Error in fetching system logs", error);
            throw new Error(error.message);
        }
    }

    public async systemLogsTable(): Promise<SystemLogs | any> {
        try {
            const result = await SystemLogs.findAll();
            return result;
        } catch (error: Error | any) {
            log.error("Error in fetching system logs", error);
            throw new Error(error.message);
        }
    }
}