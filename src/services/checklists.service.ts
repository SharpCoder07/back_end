import ChecklistRepository from '../repositories/checklists.repository';
import { SystemLogsService } from './system.logs.services';
import { ACTION } from '../utils/enum.data';

const logsService = new SystemLogsService();
export class CheckListService {
    protected module = 'checklists';
    private checklistRepository = new ChecklistRepository();
    public async index(search: string, limit: number, offset: number, sortBy: string, sortOrder: string) {
        try {
            return await this.checklistRepository.index(search, limit, offset, sortBy, sortOrder);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
    public async create(data: any, ipAddress: string, userAgent: string, userId: number) {
        try {
            const result = await this.checklistRepository.create(data);
            const logData = {
                actioned_by: userId,
                type: this.module,
                type_id: result.id,
                action: ACTION.CREATE,
                data: data || {},
                ip_address: ipAddress,
                user_agent: userAgent,
                message: 'Checklist created successfully'
            }
            await logsService.create(logData);
            return result;
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async update(id: number, data: any, ipAddress: string, userAgent: string, userId: number) {
        try {
            const result = await this.checklistRepository.update(id, data);
            const logData = {
                actioned_by: userId,
                type: this.module,
                type_id: id,
                action: ACTION.UPDATE,
                data: data || {},
                ip_address: ipAddress,
                user_agent: userAgent,
                message: 'Checklist updated successfully'
            }
            await logsService.create(logData);
            return result;
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async show(id: number) {
        try {
            return await this.checklistRepository.show(id);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
    public async delete(id: number, ipAddress: string, userAgent: string, userId: number) {
        try {
            const result = await this.checklistRepository.delete(id);
            const logData = {
                actioned_by: userId,
                type: this.module,
                type_id: id,
                action: ACTION.DELETE,
                data: result || {},
                ip_address: ipAddress,
                user_agent: userAgent,
                message: 'Checklist deleted successfully'
            }
            await logsService.create(logData);
            return result;
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
}