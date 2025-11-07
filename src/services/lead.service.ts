import { LeadRepository } from "../repositories/lead.repository";
import { SystemLogsService } from "../services/system.logs.services";
import { ACTION, leadStatus } from "../utils/enum.data";
import { log } from "../config/logger.config";
import { BaseService } from "./base.service";
import { Lead } from "../models/lead";
import { Response } from "express";
import { EntityTagService } from './entity.tag.service';
import { CountService } from "./count.service";
import { ChartService } from "./chart.service";

export class LeadService {
    private module = 'lead';
    private leadRepository: LeadRepository
    private logsService: SystemLogsService
    private entityTagService: EntityTagService
    private countService: CountService;
    private chartService: ChartService;
    constructor() {
        this.leadRepository = new LeadRepository();
        this.entityTagService = new EntityTagService();
        this.logsService = new SystemLogsService();
        this.countService = new CountService(Lead);
        this.chartService = new ChartService(Lead);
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
            const { tags = [] } = data;
            const result = await this.leadRepository.create({ ...data, assigned_by: data.assigned_to ? data.user.id : null, fv_assigned_by: data.fv_assigned_to ? data.user.id : null });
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
                await this.logsService.create(logData);
            }
             await this.entityTagService.deleteByEntityId(result.id, this.module, data);

             if (data?.tags && Array.isArray(data?.tags) && data?.tags?.length > 0) {
                const tagData = tags.map((tagId: number) => ({
                    entity_type: this.module,
                    entity_id: result.id,
                    tag_id: tagId
                }));
                tagData.ipAddress = data.ipAddress;
                tagData.userAgent = data.userAgent;
                tagData.user = data.user;
                await this.entityTagService.bulkCreate(tagData);
            }
            return result;
        } catch (error: any) {
            log.error("Error in LeadService create method", error);
            throw new Error(error.message);
        }
    }

    async update(id: number, data: any) {
        try {
            const result = await this.leadRepository.update(id, { ...data, assigned_by: data.assigned_to ? data.user.id : null, fv_assigned_by: data.fv_assigned_to ? data.user.id : null  });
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
                await this.logsService.create(logData);
            }
            await this.entityTagService.deleteByEntityId(id, this.module, data);
              if (data?.tags && Array.isArray(data.tags) && data.tags.length > 0) {
                const tagData = data.tags.map((tagId: number) => ({
                    entity_type: this.module,
                    entity_id: id,
                    tag_id: tagId,
                }));
                tagData.ipAddress = data.ipAddress;
                tagData.userAgent = data.userAgent;
                tagData.user = data.user;
                await this.entityTagService.bulkCreate(tagData);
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
                await this.logsService.create(logData);
            }
             await this.entityTagService.deleteByEntityId(id, this.module, data);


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
                await this.logsService.create(logData);
            }
        }
        return response;
       } catch (error: any) {
        log.error("Error in LeadService uploadFile method", error);
        throw new Error(error.message);
       }
    }
    async findAll(attributes:any) {
        try {
            return await this.leadRepository.findAll(attributes);
        } catch (error: any) {
            log.error("Error in LeadService findAll method", error);
            throw error;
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
                await this.logsService.create(logData);
            }
            return result;
        } catch (error: any) {
            log.error("Error in LeadService assignLeadToUser method", error);
            throw new Error(error.message);
        }
    }

    /**
     * Assigns a lead to a user for field visit.
     * @param leadId - The ID of the lead to be assigned.
     * @param data - The data containing user information and other details.
     * @returns The result of the field visit assignment operation.
     * @throws Error if the assignment fails or if an error occurs during the process.
     */ 
    public async leadFvAssignTouser(leadId: number, data: any) {
        try {
            const result = await this.leadRepository.leadFvAssignTouser(leadId, data);
            if (!result) {
               throw new Error("Lead can not assigned for field visit in LeadService");
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: leadId,
                    action: ACTION.FVASSIGN,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Lead field visit assigned to ' + data.fv_assigned_to + 'by ' + data.fv_assigned_by
                }
                await this.logsService.create(logData);
            }
            return result;
        } catch (error: any) {
            log.error("Error in field visit assign to user in LeadService", error);
            throw new Error(error.message);
        }
    }
    public async changeStatus(leadId: number, data: any) {
        try {
            const result = await this.leadRepository.changeStatus(leadId, data);
            if (!result) {
               throw new Error("Lead status not changed in LeadService");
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
                await this.logsService.create(logData);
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

    public getCompanies = async(params: any) => {
        try {
            return await this.leadRepository.getCompanies(params);
        } catch (error: any) {
            log.error("Error in LeadService getCompanies method", error);
            throw new Error(error.message);
        }
    }

    public counts = async(params: any) => {
        try {
            const statusList = ['won', 'loss'];
            const chartData = await this.chartService.generateChartData({ userId: params.userId, filter: params.filter, statusList });
            const countData =  await this.countService.getCounts({ ...params, statusList });
            const pieChart = await this.chartService.generatePieChartData({ userId: params.userId, filter: params.filter, statusList:leadStatus });
            return { ...countData, monthChart: chartData, pieChart: pieChart };
        } catch (error: any) {
            log.error("Error in LeadService counts method", error);
            throw new Error(error.message);
        }
    }
}