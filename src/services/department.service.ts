import { DepartmentUpdateDto } from "../dtos/department/department.update.dto";
import { DepartmentRepository } from "../repositories/department.repository";

export class DepartmentService {
    destroy(arg0: number) {
        throw new Error("Method not implemented.");
    }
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

    public async update(id: number, updateDto: DepartmentUpdateDto) {
        try {
            const result = await this.departmentRepository.update(updateDto.id, updateDto);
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

    public async departmentList() {
        try {
            const result = await this.departmentRepository.departmentList();
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }  
}