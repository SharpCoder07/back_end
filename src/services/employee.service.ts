import { EmployeeRepository } from "../repositories/employee.repository";
import { SystemLogsService } from '../services/system.logs.services';
import { ACTION } from '../utils/enum.data';
import { log } from '../config/logger.config';

const logsService = new SystemLogsService();

export class EmployeeService {
    protected module = 'employees';
    protected employeeRepository: EmployeeRepository

    constructor() {
        this.employeeRepository = new EmployeeRepository;
    }
    public async show(id: number | any) {
        try {
            return this.employeeRepository.show(id);
        } catch (error: any) {
            log.error("Error in EmployeeService show method", error);
            throw new Error(error.message);
        }
    }
    public async create(data: any) {
        try {
            const result = await this.employeeRepository.create(data);
            if (!result) {
                throw new Error("Employee not created");
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: result.id,
                    action: ACTION.CREATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Employee created successfully'
                }
                await logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in EmployeeService create method", error);
            throw new Error(error.message);
        }
    }
    public async update(id: number | any, data: any) {
        try {
            const result = this.employeeRepository.update(id, data);
            if (!result) {
                throw new Error("Employee not updated");
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.UPDATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Employee updated successfully'
                }
                await logsService.create(logData);
            }
            return result;
        } catch (error: any) {
            log.error("Error in EmployeeService update method", error);
            throw new Error(error.message);
        }
    }
    public async destroy(id: number, data: any) {
        try {
            const result = this.employeeRepository.delete(id);
            if (!result) {
                throw new Error("Employee not deleted");
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.DELETE,
                    data: result || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Employee deleted successfully'
                }
                await logsService.create(logData);
            }
            return result;
        } catch (error: any) {
            log.error("Error in EmployeeService delete method", error);
            throw new Error(error.message);
        }
    }
    public async findAll(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) {
       try {
        return this.employeeRepository.findAll(search, limit, offset, sortBy, sortOrder, filters);
       } catch (error: any) {
           log.error("Error in EmployeeService findAll method", error);
           throw new Error(error.message);
       }
    }

    public list = async (id: number | any) => {
        try {
            return await this.employeeRepository.list(id);
        } catch (error: any) {
            log.error("Error in EmployeeService list method", error);
            throw new Error(error.message);
        }
    }
}