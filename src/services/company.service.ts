import CompanyRepository from "../repositories/company.repository";
import Company from "../models/company";
import { UpdateCompanyDto } from "../dto/company/company.update.dto";
import { CreateCompanyDto } from "../dto/company/company.create.dto";

export default class CompanyService {
    constructor(private companyRepository: CompanyRepository) { }

    public async show(id: number): Promise<Company> {
        return await this.companyRepository.show(id);
    }

    public async create(data: CreateCompanyDto): Promise<Company> {
        return await this.companyRepository.create(data);
    }

    public async update(id: number, data: UpdateCompanyDto): Promise<Company> {
        return await this.companyRepository.update(id, data);
    }

    public async delete(id: number): Promise<number | any> {
        return await this.companyRepository.delete(id);
    }
    public async uploadFile(filePath: string) {
        return await this.companyRepository.uploadFile(filePath);
    }
    public async companyTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any): Promise<Company[]> {
        return await this.companyRepository.companyTable(search, sortBy, sortOrder, limit, offset, filters);
    }
    public async companyList(): Promise<Company[]> {
        return await this.companyRepository.companyList();
    }
}