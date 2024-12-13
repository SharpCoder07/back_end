import { DepartmentRepository } from "../repositories/department.repository";
import { SystemLogsService } from "../services/system.logs.services";
import { ACTION } from "../utils/enum.data";

const logsService = new SystemLogsService();

export class DepartmentService {
    private module = 'department'
    protected departmentRepository: DepartmentRepository
    constructor() {
        this.departmentRepository = new DepartmentRepository();
    }

    public async index() {
        return await this.departmentRepository.index();
    }

    public async show(id: number) {
        return await this.departmentRepository.show(id);
    }

    public async create(data: any) {
        try {
            const result = await this.departmentRepository.create(data);
            if (!result) {
                return false;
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
            throw new Error(error.message);
        }
    }

    public async update(id: number, data: any) {
        try {
            const result = await this.departmentRepository.update(data.id, data);
            if (!result) {
                return false;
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
            throw new Error(error.message);
        }
    }

    public async delete(id: number, data: any) {
        try {
            const result = await this.departmentRepository.delete(id);
            if (!result) {
                return false;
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
            throw new Error(error.message);
        }
    }

    public async departmentTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) {
        return await this.departmentRepository.departmentTable(search, limit, offset, sortBy, sortOrder, filters);
    }

    public async departmentList() {
        return await this.departmentRepository.departmentList();
    }
}