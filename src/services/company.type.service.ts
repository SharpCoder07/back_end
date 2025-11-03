import { log } from "../config/logger.config";
import { ACTION } from "../utils/enum.data";
import { CompanyTypeRepository } from "../repositories/company.type.repository";
import { SystemLogsService } from "./system.logs.services";
export class CompanyTypeService {
    private companyTypeRepository: CompanyTypeRepository;
    private systemLogsService: SystemLogsService;
    protected module = 'company-type';

    constructor() {
        this.companyTypeRepository = new CompanyTypeRepository();
        this.systemLogsService = new SystemLogsService();
    }
    public async getAll(search: string,
    limit: number,
    offset: number,
    sortBy: string,
    sortOrder: string,
    filters: any): Promise<any[]> {
        return this.companyTypeRepository.getAll(search,
        limit,
        offset,
        sortBy,
        sortOrder,
        filters);
    }
    public async show(id: string): Promise<any> {
        return this.companyTypeRepository.show(id);
    }
    public async create(data: any, transaction?: any): Promise<any> {
        try {
            const companyType = await this.companyTypeRepository.create(data, transaction);
            if (!companyType) {
                throw new Error("Company type not created");
            } else {
                const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: companyType.id,
                action: ACTION.CREATE,
                data: data || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: 'Company Type created successfully.'
            };
            await this.systemLogsService.create(logData);
            }
            return companyType;
        } catch (error: any) {
            log.error("Error creating companyType:", error);
            throw new Error(error);
        }
    }
    public async update(id: string, data: any): Promise<any> {
        try {
            const companyType = await this.companyTypeRepository.update(id, data);
            if (!companyType) {
                throw new Error("Company type not updated");
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.UPDATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Company Type updated successfully.'
                };
                await this.systemLogsService.create(logData);
            }
            return companyType;
        } catch (error: any) {
            log.error("Error updating company type:", error);
            throw new Error(error);
        }
    }

    public async delete(id: string): Promise<any> {
        try {
            const companyType = await this.companyTypeRepository.delete(id);
            if (!companyType) {
                throw new Error("Company type not found");
            } else {
                const logData = {
                    actioned_by: id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.DELETE,
                    data: {},
                    ip_address: "",
                    user_agent: "",
                    message: 'Company type deleted successfully.'
                };
                await this.systemLogsService.create(logData);
            }
            return companyType;
        } catch (error: any) {
            log.error("Error deleting company type:", error);
            throw new Error(error);
        }
    }

    public async listAll() {
    try {
      return await this.companyTypeRepository.companyTypeList();
    } catch (error: any) {
      log.error("Error in company type service companyList method", error);
      throw new Error(error.message);
    }
  }

    
}