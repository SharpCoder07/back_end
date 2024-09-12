import { DepartmentRepository } from "../repositories/department.repository";

export class DepartmentService {
    constructor(private readonly departmentRepository: DepartmentRepository) { }

    public async index() {
        try {
            const result = await this.departmentRepository.index();
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async show(id: number) {
        try {
            const result = await this.departmentRepository.show(id);
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async create(departmentCreateDto: any) {
        try {
            const result = await this.departmentRepository.create(departmentCreateDto);
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async update(departmentUpdateDto: any) {
        try {
            const result = await this.departmentRepository.update(departmentUpdateDto);
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async delete(id: number) {
        try {
            const result = await this.departmentRepository.delete(id);
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async departmentTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string) {
        try {
            const result = await this.departmentRepository.departmentTable(search, limit, offset, sortBy, sortOrder);
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async departmentList(company_id: number) {
        try {
            const result = await this.departmentRepository.departmentList(company_id);
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }  
}