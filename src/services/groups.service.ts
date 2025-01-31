import GroupsRepository from "../repositories/groups.repository";
import { SystemLogsService } from "./system.logs.services";
import { ACTION } from "../utils/enum.data";
import { log } from "../config/logger.config";

const logsService = new SystemLogsService();

export class GroupService {
    protected module = 'groups'
    private groupsReposigory: GroupsRepository
    constructor() {
        this.groupsReposigory = new GroupsRepository();
    }
    public async index(search: string, limit: number, offset: number, sortBy: string, sortOrder: string) {
       try {
        return await this.groupsReposigory.groupTable(search, limit, offset, sortBy, sortOrder);
       } catch (error: any) {
        log.error("Error in GroupService index method", error);
           throw new Error(error.message);
       }
    }
    public async show(id: number | any) {
        try {
            return await this.groupsReposigory.show(id);
        } catch (error: any) {
            log.error("Error in GroupService show method", error);
            throw new Error(error.message);
        }
    }
    public async create(data: any) {
        try {
            const result = await this.groupsReposigory.create(data);
            const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: result.id || 0,
                action: ACTION.CREATE,
                data: data || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: 'Group created successfully'
            }
            await logsService.create(logData);
            return result;
        } catch (error: any) {
            log.error("Error in GroupService create method", error);
            throw error;
        }
    }
    public async update(id: number | any, data: any) {
        try {
            const result = await this.groupsReposigory.update(id, data);
            const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: id || 0,
                action: ACTION.UPDATE,
                data: data || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: 'Group updated successfully'
            }
            await logsService.create(logData);
            return result;
        } catch (error: any) {
            log.error("Error in GroupService update method", error);
            throw error;
        }
    }
    public async destroy(id: number | any, data:any) {
        try {
            const result = await this.groupsReposigory.delete(id);
            const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: id || 0,
                action: ACTION.DELETE,
                data: 'Group id: ' + id || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: 'Group deleted successfully'
            }
            await logsService.create(logData);
            return result;
        } catch (error: any) {
            log.error("Error in GroupService destroy method", error);
            throw error;
        }
    }
    public async getGroupsWithChecklists() {
        try {
            return await this.groupsReposigory.getGroupsWithChecklists();
        } catch (error: any) {
            log.error("Error in GroupService getGroupsWithChecklists method", error);
            throw new Error(error.message);
        }
    }

    public async groupList() {
        try {
            return await this.groupsReposigory.groupList();
        } catch (error: any) {
            log.error("Error in GroupService groupList method", error);
            throw new Error(error.message);
        }
    }
}