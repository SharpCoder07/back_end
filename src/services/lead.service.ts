import Lead from "../models/lead";
import { LeadRepository } from "../repositories/lead.repository";
import { SystemLogsService } from "../services/system.logs.services";
import { ACTION } from "../utils/enum.data";

const logsService = new SystemLogsService();
export class LeadService {
    private module = 'lead';

    constructor(private leadRepository: LeadRepository) { }

    async show(id: number) {
        return await this.leadRepository.show(id);
    }

    async create(data: any, ipAdderss: string, userAgent: string, userId: number) {
        const result = await this.leadRepository.create({...data, assigned_by: userId});
        const logData = {
            actioned_by: userId,
            type: this.module,
            type_id: result.id,
            action: ACTION.CREATE,
            data: data || {},
            ip_address: ipAdderss,
            user_agent: userAgent,
            message: 'Lead created successfully.'
        }

        await logsService.create(logData);
        return result;
    }

    async update(id:number, data: any, ipAdderss: string, userAgent: string, userId: number) {
        const result = await this.leadRepository.update(id, {...data, assigned_by: userId});
        const logData = {
            actioned_by: userId,
            type: this.module,
            type_id: id,
            action: ACTION.UPDATE,
            data: data || {},
            ip_address: ipAdderss,
            user_agent: userAgent,
            message: 'Lead updated successfully.'
        }
        await logsService.create(logData);
        return result;
    }

    async delete(id: number | any, ipAdderss: string, userAgent: string, userId: number) {
        const result = await this.leadRepository.delete(id);
        const logData = {
            actioned_by: userId,
            type: this.module,
            type_id: id,
            action: ACTION.DELETE,
            data: "Lead ID: " + id || {},
            ip_address: ipAdderss,
            user_agent: userAgent,
            message: 'Lead deleted successfully.'
        }

        await logsService.create(logData);
        return result;
    }
    async uploadFile(filePath: string, ipAdderss: string, userAgent: string, userId: number) {
        const response = await this.leadRepository.uploadFile(filePath);
        const logData = {
            actioned_by: userId,
            type: this.module,
            action: ACTION.UPLOAD,
            data: response || {},
            ip_address: ipAdderss,
            user_agent: userAgent,
            message: 'File uploaded successfully.'
        }
        await logsService.create(logData);
        return response;
    }
    async getLeadTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) {
       return await this.leadRepository.leadTable(search, limit, offset, sortBy, sortOrder,filters );
    }
}