import { SupportRepository } from "../repositories/support.repository";
import { ACTION } from "../utils/enum.data";
import { SystemLogsService } from "./system.logs.services";

export class SupportService {
    protected supportRepository = new SupportRepository();
    protected systemLogsService = new SystemLogsService();
    protected module = 'support'

    public async findAll() {
        return await this.supportRepository.findAll();
    }
    public async show(id: number) {
        return await this.supportRepository.show(id);
    }

    public async create(data: any) {
        try {
            const result = await this.supportRepository.create(data);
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
                    message: 'Support created successfully'
                }
                await this.systemLogsService.create(logData);
            }
            return result;
        } catch (error: any) {
            throw new Error(error.message);
        }
    }
    public async update(id: number, data: any) {
        try {
            const result = await this.supportRepository.update(id, data);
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
                    message: 'Support updated successfully'
                }
                await this.systemLogsService.create(logData);
            }
            return result;
        } catch (error: any) {
            throw new Error(error.message);
        }
    }
    public async destroy(id: number, data: any) {
        try {
            const result = await this.supportRepository.destroy(id);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.DELETE,
                    data: {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Support deleted successfully'
                }
                await this.systemLogsService.create(logData);
            }
            return result;
        } catch (error: any) {
            throw new Error(error.message);
        }
    }
}