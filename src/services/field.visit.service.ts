import { FieldVisitRepository } from "../repositories/field.visit.repository";
import { ACTION } from "../utils/enum.data";
import { log } from "../config/logger.config";
import { SystemLogsService } from "./system.logs.services";
import { BaseService } from "./base.service";
import FieldVisit from "../models/field.visit";
import { CountService } from "./count.service";

export class FieldVisitService {
    private fieldVisitRepository: FieldVisitRepository;
    private logService: SystemLogsService;
    private module = "field_visit";
    private countService: CountService;
    constructor() {
        this.fieldVisitRepository = new FieldVisitRepository();
        this.logService = new SystemLogsService();
        this.countService = new CountService(FieldVisit);
    }

    async findAll(attributes: any) {
        try {
            const fieldVisits = await this.fieldVisitRepository.findAll(attributes);
            return fieldVisits;
        } catch (error: any) {
            console.error("Error in getting field visits", error);
            log.error("Error in getting field visits", error);
            throw error;
        }
    }

    async get(id: number) {
        try {
            const fieldVisit = await this.fieldVisitRepository.get(id);
            return fieldVisit;
        } catch (error: any) {
            console.error("Error in getting field visit", error);
            log.error("Error in getting field visit", error);
            throw error;
        }
    }

    async getByUserId(id: number | string) {
        try {
            const fieldVisit = await this.fieldVisitRepository.getByUserId(id);
            return fieldVisit;
        } catch (error: any) {
            console.error("Error in getting field visit", error);
            log.error("Error in getting field visit", error);
            throw error;
        }
    }

    async create(data: any) {
        try {
            const fieldVisit = await this.fieldVisitRepository.create(data);
            if (!fieldVisit) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: fieldVisit.id,
                    action: ACTION.CREATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Field visit created successfully'
                }
                await this.logService.create(logData);
            }
            return fieldVisit;
        } catch (error: any) {
            console.error("Error in creating field visit", error);
            log.error("Error in creating field visit", error);
            throw error;
        }
    }

    async update(id: number, data: any) {
        try {
            const fieldVisit = await this.fieldVisitRepository.update(id, data);
            if (!fieldVisit) {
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
                    message: 'Field visit updated successfully'
                }
                await this.logService.create(logData);
            }
            return fieldVisit;
        } catch (error: any) {
            console.error("Error in updating field visit", error);
            log.error("Error in updating field visit", error);
            throw error;
        }
    }

    async delete(id: string | number, data: any) {
        try {
            const fieldVisit = await this.fieldVisitRepository.delete(id);
            if (!fieldVisit) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.DELETE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Field visit deleted successfully'
                }
                await this.logService.create(logData);
            }
            return fieldVisit;
        } catch (error: any) {
            console.error("Error in deleting field visit", error);
            log.error("Error in deleting field visit", error);
            throw error;
        }
    }

    public assign = async (id: number, data: any) => {
        try {
            const fieldVisit = await this.fieldVisitRepository.assign(id, data);
            if (!fieldVisit) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.ASSIGN,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Field visit assigned successfully'
                }
                await this.logService.create(logData);
            }
            return fieldVisit;
        } catch (error: any) {
            console.error("Error in assigning field visit", error);
            log.error("Error in assigning field visit", error);
            throw error;
        }
    }

    public changeStatus = async (id: number, data: any) => {
        try {
            const fieldVisit = await this.fieldVisitRepository.changeStatus(id, data);
            if (!fieldVisit) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.CHANGE_STATUS,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Field visit status changed successfully'
                }
                await this.logService.create(logData);
            }
            return fieldVisit;
        } catch (error: any) {
            console.error("Error in changing field visit status", error);
            log.error("Error in changing field visit status", error);
            throw error;
        }
    }

    public getListByField = async (searchTerm: string, nameField: string) => {
        try {
            let model = FieldVisit;
            const fieldVisits = await BaseService.getListByField(model, searchTerm, nameField);
            return fieldVisits;
        } catch (error: any) {
            console.error("Error in getting field visits by field", error);
            log.error("Error in getting field visits by field", error);
            throw error;
        }
    }

    public getByCustomerId = async (customerId: number, params: any) => {
        try {
            return await this.fieldVisitRepository.getByCustomerId(customerId, params);
        } catch (error: Error | any) {
            log.error("Error in FieldVisitService getByCustomerId method", error);
            throw new Error(error.message);
        }
    }

    public assignCoworker = async (id: number, dto: any) => {
        try {
            const fieldVisit = await this.fieldVisitRepository.assignCoworker(id, dto);
            if (!fieldVisit) {
                return false;
            } else {
                const logData = {
                    actioned_by: dto.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.COWORKER,
                    data: dto || {},
                    ip_address: dto.ipAddress,
                    user_agent: dto.userAgent,
                    message: 'Field visit coworker assigned successfully'
                }
                await this.logService.create(logData);
            }
            return fieldVisit;
        } catch (error: any) {
            console.error("Error in assigning coworker to field visit", error);
            log.error("Error in assigning coworker to field visit", error);
            throw error;
        }
    }

    public counts = async (params: any) => {
        try {
            return await this.countService.getCounts(params);
        } catch (error: any) {
            log.error("Error in FieldVisitService counts method", error);
            throw new Error(error.message);
        }
    }
}