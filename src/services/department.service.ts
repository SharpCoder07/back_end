import { DepartmentRepository } from "../repositories/department.repository";
import { SystemLogsService } from "../services/system.logs.services";
import { ACTION } from "../utils/enum.data";
import { log } from "../config/logger.config";

const logsService = new SystemLogsService();

export class DepartmentService {
    private module = 'departments'
    protected departmentRepository: DepartmentRepository
    constructor() {
        this.departmentRepository = new DepartmentRepository();
    }

    public async index() {
        try {
            return await this.departmentRepository.index();
        } catch (error: Error | any) {
            log.error("Error in DepartmentService index method", error);
            throw new Error(error.message);
        }
    }

    public async show(id: number) {
        try {
            return await this.departmentRepository.show(id);
        } catch (error: Error | any) {
            log.error("Error in DepartmentService show method", error);
            throw new Error(error.message);
        }
    }

    public async create(data: any) {
        try {
            const result = await this.departmentRepository.create(data);
            if (!result) {
                throw new Error("Department not created");
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: result.id,
                    action: ACTION.CREATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Department created successfully'
                }
                await logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in DepartmentService create method", error);
            throw new Error(error.message);
        }
    }

    public async update(id: number, data: any) {
        try {
            const result = await this.departmentRepository.update(data.id, data);
            if (!result) {
                throw new Error("Department not found");
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.UPDATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Department updated successfully'
                }
                await logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in DepartmentService update method", error);
            throw new Error(error.message);
        }
    }

    public async delete(id: number, data: any) {
        try {
            const result = await this.departmentRepository.delete(id);
            if (!result) {
                throw new Error("Department not found");
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.DELETE,
                    data: result || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Department deleted successfully'
                }
                await logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in DepartmentService delete method", error);
            throw new Error(error.message);
        }
    }

    public async findAll(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) {
        try {
            return await this.departmentRepository.findAll(search, limit, offset, sortBy, sortOrder, filters);
        } catch (error: Error | any) {
            log.error("Error in DepartmentService findAll method", error);
            throw new Error(error.message);
        }
    }

    public async departmentList() {
       try {
        return await this.departmentRepository.departmentList();
       } catch (error: any) {
        log.error("Error in DepartmentService departmentList method", error);
        throw new Error(error.message);
       }
    }
}