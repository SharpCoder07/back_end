import { ACTION } from "../utils/enum.data";
import { SystemLogsService } from "./system.logs.services";
import { EntityTagRepository } from "../repositories/entity.tag.repository";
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

}