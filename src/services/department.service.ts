import { DepartmentUpdateDto } from "../dtos/department/department.update.dto";
import { DepartmentRepository } from "../repositories/department.repository";

export class DepartmentService {
    destroy(arg0: number) {
        throw new Error("Method not implemented.");
    }
    constructor(private readonly departmentRepository: DepartmentRepository) { }

    public async index() {
        return await this.departmentRepository.index();
    }

    public async show(id: number) {
        return await this.departmentRepository.show(id);
    }

    public async create(departmentCreateDto: any) {
        return await this.departmentRepository.create(departmentCreateDto);
    }

    public async update(id: number | any, updateDto: DepartmentUpdateDto) {
        return await this.departmentRepository.update(updateDto.id, updateDto);
    }

    public async delete(id: number | any) {
        return await this.departmentRepository.delete(id);
    }

    public async departmentTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) {
        return await this.departmentRepository.departmentTable(search, limit, offset, sortBy, sortOrder, filters);
    }

    public async departmentList() {
        return await this.departmentRepository.departmentList();
    }
}