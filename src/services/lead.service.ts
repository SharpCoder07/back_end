import { Lead } from "../models/lead";
import { LeadRepository } from "../repositories/lead.repository";
import { SystemLogsService } from "../services/system.logs.services";
import { ACTION } from "../utils/enum.data";

const logsService = new SystemLogsService();
export class LeadService {
    private module = 'leads';
    private leadRepository: LeadRepository
    constructor() {
        this.leadRepository = new LeadRepository();
    }

    async show(id: number) {
        return await this.leadRepository.show(id);
    }

    async create(data: any) {
        try {
            const result = await this.leadRepository.create({ ...data, assigned_by: data.user.id });
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: result.id,
                    action: ACTION.CREATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Lead created successfully.'
                }
                await logsService.create(logData);
            }
            return result;
        } catch (error: any) {
            throw new Error(error.message);
        }
    }

    async update(id: number, data: any) {
        try {
            const result = await this.leadRepository.update(id, { ...data, assigned_by: data.user.id });
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.UPDATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Lead updated successfully.'
                }
                await logsService.create(logData);
            }
            return result;
        } catch (error: any) {
            throw new Error(error.message);
        }
    }

    async delete(id: number | any, data: any) {
        try {
            const result = await this.leadRepository.delete(id);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.DELETE,
                    data: 'Lead id: ' + id || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Lead deleted successfully.'
                }
                await logsService.create(logData);
            }
            return result;
        } catch (error: any) {
            throw new Error(error.message);
        }
    }
    async uploadFile(filePath: string, data: any) {
       try {
        const response = await this.leadRepository.uploadFile(filePath);
        if (!response) {
            return false;
        } else {
            const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: (response as any).id,
                action: ACTION.UPLOAD,
                data: response || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: 'File uploaded successfully.'
            }
            await logsService.create(logData);
        }
        return response;
       } catch (error: any) {
        throw new Error(error.message);
       }
    }
    async findAll(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) {
        return await this.leadRepository.findAll(search, limit, offset, sortBy, sortOrder, filters);
    }

    public async assignLeadToUser(leadId: number, data: any) {
        try {
            const result = await this.leadRepository.assignLeadToUser(leadId, data);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: leadId,
                    action: ACTION.UPDATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Lead assigned to ' + data.assigned_to + 'by ' + data.assigned_by
                }
                await logsService.create(logData);
            }
            return result;
        } catch (error: any) {
            throw new Error(error.message);
        }
    }

    public async changeStatus(leadId: number, data: any) {
        try {
            const result = await this.leadRepository.changeStatus(leadId, data);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: leadId,
                    action: ACTION.UPDATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Lead status changed to ' + data.status
                }
                await logsService.create(logData);
            }
            return result;
        } catch (error: any) {
            throw new Error(error.message);
        }
    }
}