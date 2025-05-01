import ChecklistRepository from '../repositories/checklists.repository';
import { SystemLogsService } from './system.logs.services';
import { ACTION } from '../utils/enum.data';
import { log } from '../config/logger.config';
import { BaseService } from './base.service';
import CheckList from '../models/checklist';

const logsService = new SystemLogsService();
export class CheckListService {
    protected module = 'checklist';
    private checklistRepository = new ChecklistRepository();
    public async index(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) {
        try {
            return await this.checklistRepository.index(search, limit, offset, sortBy, sortOrder, filters);
        } catch (error: Error | any) {
            log.error("Error in CheckListService index method", error);
            throw new Error(error.message || "Error in fetching checklists");
        }
    }
    public async create(data: any) {
        try {
            const result = await this.checklistRepository.create(data);
            const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: result.id,
                action: ACTION.CREATE,
                data: data || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: 'Checklist created successfully'
            }
            await logsService.create(logData);
            return result;
        } catch (error: Error | any) {
            log.error("Error in CheckListService create method", error);
            throw error;
        }
    }

    public async update(id: number, data: any) {
        try {
            const result = await this.checklistRepository.update(id, data);
            const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: id,
                action: ACTION.UPDATE,
                data: data || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: 'Checklist updated successfully'
            }
            await logsService.create(logData);
            return result;
        } catch (error: Error | any) {
            log.error("Error in CheckListService update method", error);
            throw error;
        }
    }

    public async show(id: number) {
        try {
            return await this.checklistRepository.show(id);
        } catch (error: Error | any) {
            log.error("Error in CheckListService show method", error);
            throw error;
        }
    }
    public async delete(id: number, data:any) {
        try {
            const result = await this.checklistRepository.delete(id);
            const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: id,
                action: ACTION.DELETE,
                data: result || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: 'Checklist deleted successfully'
            }
            await logsService.create(logData);
            return result;
        } catch (error: Error | any) {
            log.error("Error in CheckListService delete method", error);
            throw error;
        }
    }

    public async getListByField(field: string, value: string) {
        try {
            const model = CheckList
            return await BaseService.getListByField(model, field, value);
        } catch (error: Error | any) {
            log.error("Error in CheckListService getListByField method", error);
            throw error;
        }
    }
}