import { ACTION } from "../utils/enum.data";
import { SystemLogsService } from "./system.logs.services";
import { EntityTagRepository } from "../repositories/entity.tag.repository";
import { Tags } from "../models/tags";
export class EntityTagService {
    private systemLogsService: SystemLogsService;
    private entityTagRepository = new EntityTagRepository();
    private module = 'entity_tag';

    constructor() {
        this.systemLogsService = new SystemLogsService();
        this.entityTagRepository = new EntityTagRepository();
    }

    public getAll = async (attributes?: string[]) => {
        try {
            return await this.entityTagRepository.getAll(attributes);
        } catch (error: any) {
            console.log("Error in EntityTagService.getAll:", error);
            throw error;
        }
    }

    public get = async (id: number, attributes?: string[]) => {
        try {
            return await this.entityTagRepository.get(id, { attributes });
        } catch (error: any) {
            console.log("Error in EntityTagService.get:", error);
            throw error;
        }
    }

    public create = async (data: any) => {
        try {
            const result = await this.entityTagRepository.create(data);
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
                    message: 'Entity tag created successfully'
                }
                await this.systemLogsService.create(logData);
            }
            return result;
        } catch (error: any) {
            console.log("Error in EntityTagService.create:", error);
            throw error;
        }
    }

    public update = async (id: number, data: any) => {
        try {
            const result = await this.entityTagRepository.update(id, data);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.UPDATE,
                    data: result || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Entity tag updated successfully'
                }
                await this.systemLogsService.create(logData);
            }
            return result;
        } catch (error: any) {
            console.log("Error in EntityTagService.update:", error);
            throw error;
        }
    }

    public delete = async (id: number, data: any) => {
        try {
            const result = await this.entityTagRepository.delete(id);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.DELETE,
                    data: result || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Entity tag deleted successfully'
                }
                await this.systemLogsService.create(logData);
            }
            return result;
        } catch (error: any) {
            console.log("Error in EntityTagService.delete:", error);
            throw error;
        }
    }

    public async bulkCreate(data: any) {
        try {
            const result = await this.entityTagRepository.bulkCreate(data);
            if (!result) {
                return false;
            } else {
                result.map(async (res: any) => {
                    const logData = {
                        actioned_by: data.user.id,
                        type: this.module,
                        type_id: res.id,
                        action: ACTION.CREATE,
                        data: res || {},
                        ip_address: data.ipAddress,
                        user_agent: data.userAgent,
                        message: 'Entity tags created successfully'
                    };
                    await this.systemLogsService.create(logData);
                });
            }
            return result;
        } catch (error: any) {
            console.log("Error in EntityTagService.bulkCreate:", error);
            throw error;
        }
    }

    public async deleteByEntityId(entityId: number, entityType: string, data: any) {
        try {
            const result = await this.entityTagRepository.deleteByEntityId(entityId, entityType);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: entityId,
                    action: ACTION.DELETE,
                    data: result || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Entity tags deleted successfully'
                }
                await this.systemLogsService.create(logData);
            }
            return result;
        } catch (error: any) {
            console.log("Error in EntityTagService.deleteByEntityId:", error);
            throw error;
        }
    }

    public async list(data: any) {
        try {
            return await this.entityTagRepository.list(data);
        } catch (error: any) {
            console.log("Error in EntityTagService.list:", error);
            throw error;
        }
    }
}