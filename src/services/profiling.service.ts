import { LeadRepository } from "../repositories/lead.repository";
import { ProfilingRepository } from "../repositories/profiling.repository";
import { SystemLogsService } from "../services/system.logs.services";
import { ACTION } from "../utils/enum.data";
import { LeadService } from "./lead.service";

const logsService = new SystemLogsService();
export class ProfilingService {
    private readonly module = 'profiling';
    protected leadService = new LeadService(new LeadRepository());
    constructor(protected repository: ProfilingRepository) { }

    public async show(id: number) {
        return await this.repository.show(id);

    }
    public async create(data: any) {
        const result = await this.repository.create(data);
        const logData = {
            actioned_by: data.userId,
            type: this.module,
            type_id: result.id,
            action: ACTION.CREATE,
            data: data || {},
            ip_address: data.ipAddress,
            user_agent: data.userAgent,
            message: 'Profiling created successfully.'
        }

        await logsService.create(logData);
        return result;
    }

    public async update(id: number, data: any) {
        const result = await this.repository.update(id, data);
        const logData = {
            actioned_by: data.userId,
            type: this.module,
            type_id: id,
            action: ACTION.UPDATE,
            data: data || {},
            ip_address: data.ipAddress,
            user_agent: data.userAgent,
            message: 'Profiling updated successfully.'
        }

        await logsService.create(logData);
        return result;

    }
    public async delete(id: number, data: any) {
        const result = await this.repository.delete(id);
        const logData = {
            actioned_by: data.userId,
            type: this.module,
            type_id: id,
            action: ACTION.DELETE,
            data: result || {},
            ip_address: data.ipAddress,
            user_agent: data.userAgent,
            message: 'Profiling id: ' + id + ' deleted successfully.'
        }

        await logsService.create(logData);
        return result;

    }
    public async uploadFile(filePath: string, data: any) {
        const result = await this.repository.uploadFile(filePath);
        const logData = {
            actioned_by: data.userId,
            type: this.module,
            action: ACTION.UPLOAD,
            data: result || {},
            ip_address: data.ipAddress,
            user_agent: data.userAgent,
            message: 'Profiling file uploaded successfully.'
        }

        await logsService.create(logData);
        return result;

    }
    public async getProfilingTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any, type: string) {
        return await this.repository.profilingTable(search, limit, offset, sortBy, sortOrder, filters, type);
    }
    public async changeStatus(id: number | any, data: any) {
        const result = await this.repository.changeStatus(id, data.status);
        const logData = {
            actioned_by: data.userId,
            type: this.module,
            action: ACTION.UPDATE,
            data: result || {},
            ip_address: data.ipAddress,
            user_agent: data.userAgent,
            message: 'Profiling id: ' + id + ' status changed to: ' + data.status
         }

        return result;
    }

}