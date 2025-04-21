import { DesignationRepository } from "../repositories/designation.repository";
import { SystemLogsService } from "../services/system.logs.services";
import { ACTION } from "../utils/enum.data";
import { log } from "../config/logger.config";

const logsService = new SystemLogsService();

export class DesignationService {
    private module = 'designation'
    protected designationRepository: DesignationRepository

    constructor() {
        this.designationRepository = new DesignationRepository();
    }

    public async index() {
        try {
            return await this.designationRepository.index();
        } catch (error: Error | any) {
            log.error("Error in DesignationService index method", error);
            throw new Error(error.message);
        }
    }

    public async show(id: number | any) {
        try {
            return await this.designationRepository.show(id);
        } catch (error: Error | any) {
            log.error("Error in DesignationService show method", error);
            throw new Error(error.message);
        }
    }

    public async create(data: any) {
        try {
            const result = await this.designationRepository.create(data);
            if (!result) {
               throw new Error("Designation not created");
            }
            const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: result.id,
                action: ACTION.CREATE,
                data: data || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: 'Designation created successfully'
            }
            await logsService.create(logData);

            return result;
        } catch (error: Error | any) {
            log.error("Error in DesignationService create method", error);
            throw new Error(error.message);
        }

    }

    public async update(id: number, data: any) {
        try {
            const result = await this.designationRepository.update(id, data);
            if (!result) {
               throw new Error("Designation not found");
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.UPDATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Designation updated successfully'
                }
                await logsService.create(logData);
            }

            return result;
        } catch (error: Error | any) {
            log.error("Error in DesignationService update method", error);
            throw new Error(error.message);
        }
    }

    public async delete(id: number, data: any) {
        try {
            const result = await this.designationRepository.delete(id);
            if (!result) {
                throw new Error("Designation not found");
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.UPDATE,
                    data: 'Designation id: ' + id || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Designation deleted successfully'
                }
                await logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in DesignationService delete method", error);
            throw new Error(error.message);
        }
    }
    public async designationTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) {
        try {
            return await this.designationRepository.designationTable(search, limit, offset, sortBy, sortOrder, filters);
        } catch (error: Error | any) {
            log.error("Error in DesignationService designationTable method", error);
            throw new Error(error.message);
        }
    }
    public async designationList(id:number, search: string) {
        try {
            return await this.designationRepository.designationList(id, search);
        } catch (error: Error | any) {
            log.error("Error in DesignationService designationList method", error);
            throw new Error(error.message);
        }
    }
}
