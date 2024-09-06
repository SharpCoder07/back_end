import CompanyRepository from "../repositories/company.repository";
import Company from "../models/company";

export default class CompanyService {
    constructor(private companyRepository: CompanyRepository) {}

    public async index(): Promise<Company[]> {
        try {
            return await this.companyRepository.index();
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async show(id: number): Promise<Company> {
        try {
            return await this.companyRepository.show(id);
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async create(data: Company): Promise<Company> {
        try {
            return await this.companyRepository.create(data);
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async update(id: number, data: Company): Promise<Company> { 
        try {
            return await this.companyRepository.update(id, data);
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async delete(id: number): Promise<void> {    
        try {
            await this.companyRepository.delete(id);
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }
    public async companyTableData(): Promise<Company[]> {
        try {
            return await this.companyRepository.companyTableData();
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }
    public async uploadFile(filePath: string) {
        try {
            return await this.companyRepository.uploadFile(filePath);
        } catch (error) {
            throw new Error(`Error uploading company data: ${error.message}`);
        }
    }
    public async companyTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string): Promise<Company[]> {
        try {
            return await this.companyRepository.companyTable( search, sortBy, sortOrder, limit, offset );
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }
}