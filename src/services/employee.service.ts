import { CreateEmployeeDto } from "../dtos/employee/employee.create.dto";
import { UpdateEmployeeDto } from "../dtos/employee/employee.updpate.dto";
import { EmployeeRepository } from "../repositories/employee.repository";

export class EmployeeService {
    protected employeeRepository: EmployeeRepository

    constructor() {
        this.employeeRepository = new EmployeeRepository;
    }
    public async show(id:number) {
        return this.employeeRepository.show(id);
    }
    public async create(data:CreateEmployeeDto) {
        try {
        return this.employeeRepository.create(data);

        } catch (error:Error | any ) {
            throw Error(error.message);
        }
    }
    public async update(id: number, data:UpdateEmployeeDto) {
        return this.employeeRepository.update(id, data);
    }
    public async destroy(id:number) {
        return this.employeeRepository.delete(id);
    }
    public async uploadImage(filePath:string) {
        return this.employeeRepository.uploadImage(filePath);
    }
    public async employeeTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string) {
        return this.employeeRepository.employeeTable(search, limit, offset, sortBy, sortOrder);
    }
}