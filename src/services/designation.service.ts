import { DesignationUpdateDto } from "../dto/designation/designation.update.dto";
import { DesignationRepository } from "../repositories/designation.repository";
import { SystemLogsService } from "../services/system.logs.services";
import { ACTION } from "../utils/enum.data";

const logsService = new SystemLogsService();

export class DesignationService {
    private module = 'designations'
    protected designationRepository: DesignationRepository

    constructor() {
        this.designationRepository = new DesignationRepository();
    }

    public async index() {
        return await this.designationRepository.index();

    }

    public async show(id: number | any) {
        return await this.designationRepository.show(id);

    }

    public async create(data: any) {
        try {
            const result = await this.designationRepository.create(data);
            if (!result) {
                return false;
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
            throw new Error(error.message);
        }

    }

    public async update(id: number, data: any) {
        try {
            const result = await this.designationRepository.update(id, data);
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
                    message: 'Designation updated successfully'
                }
                await logsService.create(logData);
            }

            return result;
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async delete(id: number, data: any) {
        try {
            const result = await this.designationRepository.delete(id);
            if (!result) {
                return false;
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
            throw new Error(error.message);
        }
    }
    public async designationTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) {
        return await this.designationRepository.designationTable(search, limit, offset, sortBy, sortOrder, filters);
    }
    public async designationList() {
        return await this.designationRepository.designationList();
    }
}
