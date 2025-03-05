import CompanyRepository from "../repositories/company.repository";
import Company from "../models/company";
import { UpdateCompanyDto } from "../dto/company/company.update.dto";
import { CreateCompanyDto } from "../dto/company/company.create.dto";
import { SystemLogsService } from "../services/system.logs.services";
import { ACTION } from "../utils/enum.data";
import { log } from "../config/logger.config";

const logsService = new SystemLogsService();

export default class CompanyService {
    private module = 'company';
    private companyRepository: CompanyRepository
    constructor() {
        this.companyRepository = new CompanyRepository();
    }

    public async show(id: number): Promise<Company> {
        try {
            return await this.companyRepository.show(id);
        } catch (error: any) {
            log.error("Error in CompanyService show method", error);
            throw new Error(error.message);
        }

    }

    public async create(data: CreateCompanyDto): Promise<Company> {
        try {
            const result = await this.companyRepository.create(data);
            const logData = {
                actioned_by: data.user.id || "",
                type: this.module,
                type_id: result.id || "",
                action: ACTION.CREATE,
                data: result || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: 'Company created successfully.'
            }
            await logsService.create(logData);

            return result;
        } catch (error: any) {
            log.error("Error in CompanyService create method", error);
            throw new Error(error.message);
        }
    }

    public async update(id: number, data: UpdateCompanyDto): Promise<Company> {
        try {
            const result = await this.companyRepository.update(id, data);
            const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: id,
                action: ACTION.UPDATE,
                data: result || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: 'Company updated successfully.'
            }

            await logsService.create(logData);
            return result;
        } catch (error: any) {
            log.error("Error in CompanyService update method", error);
            throw new Error(error.message);
        }
    }

    public async delete(id: number, data: any): Promise<number | any> {
        try {
            const result = await this.companyRepository.delete(id);
            const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: id,
                action: ACTION.DELETE,
                data: 'Company id: ' + id || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: 'Company deleted successfully.'
            }

            await logsService.create(logData);
            return result;
        } catch (error: any) {
            log.error("Error in CompanyService delete method", error);
            throw new Error(error.message);
        }
    }
    public async uploadFile(filePath: string, data: any) {
        try {
            const result = await this.companyRepository.uploadFile(filePath);
            const logData = {
                actioned_by: data.user.id,
                type: this.module,
                action: ACTION.UPLOAD,
                data: result || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: 'File uploaded successfully.'
            }

            await logsService.create(logData);
            return result;
        } catch (error: any) {
            log.error("Error in CompanyService uploadFile method", error);
            throw new Error(error.message);
        }
    }
    public async findAll(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any): Promise<Company[]> {
        try {
            return await this.companyRepository.findAll(search, sortBy, sortOrder, limit, offset, filters);
        } catch (error: any) {
            log.error("Error in CompanyService findAll method", error);
            throw new Error(error.message);
        }
    }
    public async companyList(authUserCompanyId: number | string, params: string): Promise<Company[]> {
       try {
        return await this.companyRepository.companyList(authUserCompanyId, params);
       } catch (error: any) {
           log.error("Error in CompanyService companyList method", error);
           throw new Error(error.message);
       }
    }
}