import { FieldVisitRepository } from "../repositories/field.visit.repository";
import { ACTION } from "../utils/enum.data";
import { log } from "../config/logger.config";
import { SystemLogsService } from "./system.logs.services";

export class FieldVisitService {
    private fieldVisitRepository: FieldVisitRepository;
    private logService: SystemLogsService;
    private module = "field_visit";
    constructor() {
        this.fieldVisitRepository = new FieldVisitRepository();
        this.logService = new SystemLogsService();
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

    async get(id: string | number) {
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

    async update(id: string | number, data: any) {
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

    async delete(id: string | number, data:any) {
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

}