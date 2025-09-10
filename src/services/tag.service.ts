import { TagRepository } from "../repositories/tag.repository";
import { ACTION } from "../utils/enum.data";
import { SystemLogsService } from "./system.logs.services";

export class TagService {
    private tagsRepository: TagRepository;
    private systemLogsService: SystemLogsService;
    private module = 'tag';

    constructor() {
        this.tagsRepository = new TagRepository();
        this.systemLogsService = new SystemLogsService();
    }

    public getAll = async (attributes?: string[]) => {
        return this.tagsRepository.getAll(attributes);
    }

    public get = async (id: number, attributes?: string[]) => {
        try {
            return this.tagsRepository.get(id, { attributes });
        } catch (error: any) {
            console.error('Error in TagService.get:', error);
            throw error;
        }
    }

    public list = async (search: string) => {
        try {
            return this.tagsRepository.list(search);
        } catch (error: any) {
            console.error('Error in TagService.list:', error);
            throw error;
        }
    }

    public create = async (data: any) => {
        try {
            const result = await this.tagsRepository.create(data);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data?.user?.id,
                    type: this.module,
                    type_id: result.id,
                    action: ACTION.CREATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Tag created successfully'
                }
                await this.systemLogsService.create(logData);
            }
            return result;
        } catch (error: any) {
            console.error('Error in TagService.create:', error);
            throw error;
        }
    }
    public update = async (id: number, data: any) => {
        try {
            const result = await this.tagsRepository.update(id, data);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data?.user?.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.UPDATE,
                    data: result || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Tag updated successfully'
                }
                await this.systemLogsService.create(logData);
            }
            return result;
        } catch (error: any) {
            console.error('Error in TagService.update:', error);
            throw error;
        }
    }

    public delete = async (id: number, data?: any) => {
        try {
            const result = await this.tagsRepository.delete(id);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data?.user?.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.DELETE,
                    data: result || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Tag deleted successfully'
                }
                await this.systemLogsService.create(logData);
            }
            return result;
        } catch (error: any) {
            console.error('Error in TagService.delete:', error);
            throw error;
        }
    }
}