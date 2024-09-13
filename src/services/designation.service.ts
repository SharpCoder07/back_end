import { DesignationRepository } from "../repositories/designation.repository";

export class DesignationService {
    constructor(private readonly designationRepository: DesignationRepository) { }

    public async index() {
       try {
        return await this.designationRepository.index();
       } catch (error: Error | any) {
        throw Error(`${error.message}`);
       }
    }

    public async show(id: number) {
        try {
            return await this.designationRepository.show(id);
        } catch (error: Error | any) {
            throw Error(`${error.message}`);
        }
    }

    public async create(data: any) {
        try {
            return await this.designationRepository.create(data);
        } catch (error: Error | any) {
            throw Error(`${error.message}`);
        }
    }

    public async update(data: any) {
        try {
            return await this.designationRepository.update(data);
        } catch (error: Error | any) {
            throw Error(`${error.message}`);
        }
    }

    public async delete(id: number) {
        try {
            return await this.designationRepository.delete(id);
        } catch (error: Error | any) {
            throw Error(`${error.message}`);
        }
    }
    public async designationTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string) {
        try {
            return await this.designationRepository.designationTable(search, limit, offset, sortBy, sortOrder);
        } catch (error: Error | any) {
            throw Error(`${error.message}`);
        }
    }
    public async designationList(company_id: number) {
        try {
            return await this.designationRepository.designationList(company_id);
        } catch (error: Error | any) {
            throw Error(`${error.message}`);
        }
    }
}
