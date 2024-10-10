import  SystemLogs  from "../models/system.logs";
import { BaseRepository } from "./base/base.repository";

export class SystemLogsRepository extends BaseRepository<SystemLogs> {
    public async index(): Promise<SystemLogs[]> {
       try {
        const systemLogs = await SystemLogs.findAll();
        return systemLogs;
       } catch (error: Error | any) {
        throw new Error(error.message);
       }
    }
}