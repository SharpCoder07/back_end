import { CreateEmployeeDto } from "../dtos/employee/employee.create.dto";
import { UpdateEmployeeDto } from "../dtos/employee/employee.updpate.dto";
import { EmployeeRepository } from "../repositories/employee.repository";

export class EmployeeService {
    protected employeeRepository: EmployeeRepository

    constructor() {
        this.employeeRepository = new EmployeeRepository;
    }
    public async show(id: number | any) {
        return this.employeeRepository.show(id);
    }
    public async create(data: CreateEmployeeDto) {
        return this.employeeRepository.create(data);
    }
    public async update(id: number | any, data: UpdateEmployeeDto) {
        return this.employeeRepository.update(id, data);
    }
    public async destroy(id: number | any) {
        return this.employeeRepository.delete(id);
    }
    public async employeeTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) {
        return this.employeeRepository.employeeTable(search, limit, offset, sortBy, sortOrder, filters);
    }
}