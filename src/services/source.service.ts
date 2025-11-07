import { log } from "../config/logger.config";
import { ACTION } from "../utils/enum.data";
import { SourceRepository } from "../repositories/source.repository";
import { SystemLogsService } from "./system.logs.services";
export class SourceService {
    private sourceRepository: SourceRepository;
    private systemLogsService: SystemLogsService;
    protected module = 'source';

    constructor() {
        this.sourceRepository = new SourceRepository();
        this.systemLogsService = new SystemLogsService();
    }
    public async getAll(search: string,
    limit: number,
    offset: number,
    sortBy: string,
    sortOrder: string,
    filters: any): Promise<any[]> {
        return this.sourceRepository.getAll(search,
        limit,
        offset,
        sortBy,
        sortOrder,
        filters);
    }
    public async show(id: string): Promise<any> {
        return this.sourceRepository.show(id);
    }
    public async create(data: any, transaction?: any): Promise<any> {
        try {
            const source = await this.sourceRepository.create(data, transaction);
            if (!source) {
                throw new Error("Source not created");
            } else {
                const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: source.id,
                action: ACTION.CREATE,
                data: data || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: 'Source created successfully.'
            };
            await this.systemLogsService.create(logData);
            }
            return source;
        } catch (error: any) {
            log.error("Error creating source:", error);
            throw new Error(error);
        }
    }
    public async update(id: string, data: any): Promise<any> {
        try {
            const source = await this.sourceRepository.update(id, data);
            if (!source) {
                throw new Error("Source not updated");
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.UPDATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Source updated successfully.'
                };
                await this.systemLogsService.create(logData);
            }
            return source;
        } catch (error: any) {
            log.error("Error updating source:", error);
            throw new Error(error);
        }
    }

    public async delete(id: string): Promise<any> {
        try {
            const source = await this.sourceRepository.delete(id);
            if (!source) {
                throw new Error("Source not found");
            } else {
                const logData = {
                    actioned_by: id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.DELETE,
                    data: {},
                    ip_address: "",
                    user_agent: "",
                    message: 'Source deleted successfully.'
                };
                await this.systemLogsService.create(logData);
            }
            return source;
        } catch (error: any) {
            log.error("Error deleting source:", error);
            throw new Error(error);
        }
    }

    public async listAll() {
    try {
      return await this.sourceRepository.sourceList();
    } catch (error: any) {
      log.error("Error in source service source method", error);
      throw new Error(error.message);
    }
  }

    
}