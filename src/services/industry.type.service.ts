import { log } from "../config/logger.config";
import { ACTION } from "../utils/enum.data";
import { IndustryTypeRepository } from "../repositories/industry.type.repository";
import { SystemLogsService } from "./system.logs.services";
export class IndustryTypeService {
    private industryTypeRepository: IndustryTypeRepository;
    private systemLogsService: SystemLogsService;
    protected module = 'industry-type';

    constructor() {
        this.industryTypeRepository = new IndustryTypeRepository();
        this.systemLogsService = new SystemLogsService();
    }
    public async getAll(attributes?: any[]): Promise<any[]> {
        return this.industryTypeRepository.getAll(attributes);
    }
    public async show(id: string): Promise<any> {
        return this.industryTypeRepository.show(id);
    }
    public async create(data: any, transaction?: any): Promise<any> {
        try {
            const industryType = await this.industryTypeRepository.create(data, transaction);
            if (!industryType) {
                throw new Error("Industry type not created");
            } else {
                const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: industryType.id,
                action: ACTION.CREATE,
                data: data || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: 'Industry Type created successfully.'
            };
            await this.systemLogsService.create(logData);
            }
            return industryType;
        } catch (error: any) {
            log.error("Error creating industryType:", error);
            throw new Error(error);
        }
    }
    public async update(id: string, data: any): Promise<any> {
        try {
            const industryType = await this.industryTypeRepository.update(id, data);
            if (!industryType) {
                throw new Error("Industry type not updated");
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.UPDATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Industry Type updated successfully.'
                };
                await this.systemLogsService.create(logData);
            }
            return industryType;
        } catch (error: any) {
            log.error("Error updating industry type:", error);
            throw new Error(error);
        }
    }

    public async delete(id: string): Promise<any> {
        try {
            const industryType = await this.industryTypeRepository.delete(id);
            if (!industryType) {
                throw new Error("Industry type not found");
            } else {
                const logData = {
                    actioned_by: id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.DELETE,
                    data: {},
                    ip_address: "",
                    user_agent: "",
                    message: 'Industry type deleted successfully.'
                };
                await this.systemLogsService.create(logData);
            }
            return industryType;
        } catch (error: any) {
            log.error("Error deleting industry type:", error);
            throw new Error(error);
        }
    }

    
}