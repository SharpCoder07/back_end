import { LeadRepository } from "../repositories/lead.repository";
import { SystemLogsService } from "../services/system.logs.services";
import { ACTION } from "../utils/enum.data";
import { log } from "../config/logger.config";
import { BaseService } from "./base.service";
import { Lead } from "../models/lead";
import { Response } from "express";

const logsService = new SystemLogsService();
export class LeadService {
    private module = 'lead';
    private leadRepository: LeadRepository
    constructor() {
        this.leadRepository = new LeadRepository();
    }

    async show(id: number) {
        try {
            return await this.leadRepository.show(id);
        } catch (error: any) {
            log.error("Error in LeadService show method", error);
            throw new Error(error.message);
        }
    }

    async create(data: any) {
        try {
            const result = await this.leadRepository.create({ ...data, assigned_by: data.user.id });
            if (!result) {
               throw new Error("Lead not created");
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
            log.error("Error in LeadService create method", error);
            throw new Error(error.message);
        }
    }

    async update(id: number, data: any) {
        try {
            const result = await this.leadRepository.update(id, { ...data, assigned_by: data.user.id });
            if (!result) {
                throw new Error("Lead not updated");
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
            log.error("Error in LeadService update method", error);
            throw new Error(error.message);
        }
    }

    async delete(id: number | any, data: any) {
        try {
            const result = await this.leadRepository.delete(id);
            if (!result) {
                throw new Error("Lead not deleted");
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
            log.error("Error in LeadService delete method", error);
            throw new Error(error.message);
        }
    }
    async uploadFile(file: Express.Multer.File, data:any) {
       try {
        const response = await this.leadRepository.uploadFile(file);
        if (!response) {
            throw new Error("File not uploaded");
        } else {
            for(const item of response) {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: item.id,
                    action: ACTION.UPLOAD,
                    data: item || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'File uploaded successfully.'
                }
                await logsService.create(logData);
            }
        }
        return response;
       } catch (error: any) {
        log.error("Error in LeadService uploadFile method", error);
        throw new Error(error.message);
       }
    }
    async findAll(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any, user: any) {
        try {
            return await this.leadRepository.findAll(search, limit, offset, sortBy, sortOrder, filters, user);
        } catch (error: any) {
            log.error("Error in LeadService findAll method", error);
            throw new Error(error.message);
        }
    }

    public async assignLeadToUser(leadId: number, data: any) {
        try {
            const result = await this.leadRepository.assignLeadToUser(leadId, data);
            if (!result) {
               throw new Error("Lead not assigned");
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: leadId,
                    action: ACTION.ASSIGN,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Lead assigned to ' + data.assigned_to + 'by ' + data.assigned_by
                }
                await logsService.create(logData);
            }
            return result;
        } catch (error: any) {
            log.error("Error in LeadService assignLeadToUser method", error);
            throw new Error(error.message);
        }
    }

    public async changeStatus(leadId: number, data: any) {
        try {
            const result = await this.leadRepository.changeStatus(leadId, data);
            if (!result) {
               throw new Error("Lead status not changed");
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
            log.error("Error in LeadService changeStatus method", error);
            throw new Error(error.message);
        }
    }
    public getList = async() => {
        try {
            return await this.leadRepository.getList();
        } catch (error: any) {
            log.error("Error in LeadService getList method", error);
            throw new Error(error.message);
        }
    }

    public getListByField = async(searchTerm: string, nameField:string = 'name') => {
        try {
            const model = Lead
            return await BaseService.getListByField(model, searchTerm, nameField);
        } catch (error: any) {
            log.error("Error in LeadService dynamicList method", error);
            throw new Error(error.message);
        }
    }

    public export = async(data:any, res:Response) => {
        try {
            return await this.leadRepository.export(data, res);
        } catch (error: any) {
            log.error("Error in LeadService export method", error);
            throw new Error(error.message);
        }
    }
}