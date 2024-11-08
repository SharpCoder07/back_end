import { CreateEmployeeDto } from "../dto/employee/employee.create.dto";
import { UpdateEmployeeDto } from "../dto/employee/employee.updpate.dto";
import { EmployeeRepository } from "../repositories/employee.repository";
import { SystemLogsService } from '../services/system.logs.services';
import { ACTION } from '../utils/enum.data';

const logsService = new SystemLogsService();

export class EmployeeService {
    protected module = 'employee';
    protected employeeRepository: EmployeeRepository

    constructor() {
        this.employeeRepository = new EmployeeRepository;
    }
    public async show(id: number | any) {
        return this.employeeRepository.show(id);
    }
    public async create(data: CreateEmployeeDto, ipAddress: string, userAgent: string, userId: number) {
        try {
            const result = await this.employeeRepository.create(data);
            const logData = {
                actioned_by: userId,
                type: this.module,
                type_id: result.id,
                action: ACTION.CREATE,
                data: data || {},
                ip_address: ipAddress,
                user_agent: userAgent,
                message: 'Employee created successfully'
            }
            await logsService.create(logData);
            return result;
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
    public async update(id: number | any, data: UpdateEmployeeDto, ipAddress: string, userAgent: string, userId: number) {
        try {
            const result = this.employeeRepository.update(id, data);
            const logData = {
                actioned_by: userId,
                type: this.module,
                type_id: id,
                action: ACTION.UPDATE,
                data: data || {},
                ip_address: ipAddress,
                user_agent: userAgent,
                message: 'Employee updated successfully'
            }
            await logsService.create(logData);
            return result;
        } catch (error: any) {
            throw new Error(error.message);
        }
    }
    public async destroy(id: number | any, ipAddress: string, userAgent: string, userId: number) {
        try {
            const result = this.employeeRepository.delete(id);
            const logData = {
                actioned_by: userId,
                type: this.module,
                type_id: id,
                action: ACTION.DELETE,
                data: 'Employee id: ' + id || {},
                ip_address: ipAddress,
                user_agent: userAgent,
                message: 'Employee deleted successfully'
            }
            await logsService.create(logData);
            return result;
        } catch (error: any) {
            throw new Error(error.message);
        }
    }
    public async employeeTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) {
        return this.employeeRepository.employeeTable(search, limit, offset, sortBy, sortOrder, filters);
    }
}