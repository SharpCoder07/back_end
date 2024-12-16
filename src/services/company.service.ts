import CompanyRepository from "../repositories/company.repository";
import Company from "../models/company";
import { UpdateCompanyDto } from "../dto/company/company.update.dto";
import { CreateCompanyDto } from "../dto/company/company.create.dto";
import { SystemLogsService } from "../services/system.logs.services";
import { ACTION } from "../utils/enum.data";
import { ParamsDictionary } from "express-serve-static-core";
const logsService = new SystemLogsService();

export default class CompanyService {
    private module = 'company'
    private companyRepository: CompanyRepository
    constructor() {
        this.companyRepository = new CompanyRepository();
    }

    public async show(id: number): Promise<Company> {
        return await this.companyRepository.show(id);

    }

    public async create(data: CreateCompanyDto): Promise<Company> {
        const result = await this.companyRepository.create(data);
        const logData = {
            actioned_by: data.user.id,
            type: this.module,
            type_id: result.id,
            action: ACTION.CREATE,
            data: result || {},
            ip_address: data.ipAddress,
            user_agent: data.userAgent,
            message: 'Company created successfully.'
        }

        await logsService.create(logData);
        return result;
    }

    public async update(id: number, data: UpdateCompanyDto): Promise<Company> {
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
    }

    public async delete(id: number, data: any): Promise<number | any> {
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
    }
    public async uploadFile(filePath: string, data: any) {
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
    }
    public async companyTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any): Promise<Company[]> {
        return await this.companyRepository.companyTable(search, sortBy, sortOrder, limit, offset, filters);
    }
    public async companyList(params: string): Promise<Company[]> {
        return await this.companyRepository.companyList(params);
    }
}