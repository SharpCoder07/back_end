import { DepartmentUpdateDto } from "../dto/department/department.update.dto";
import { DepartmentRepository } from "../repositories/department.repository";
import { SystemLogsService } from "../services/system.logs.services";
import { ACTION } from "../utils/enum.data";

const logsService = new SystemLogsService();

export class DepartmentService {
    private module = 'department'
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

    public async create(departmentCreateDto: any, ipAddress: string, userAgent: string, userId: number) {
        const result = await this.departmentRepository.create(departmentCreateDto);
        const logData = {
            actioned_by: userId,
            type: this.module,
            type_id: result.id,
            action: ACTION.CREATE,
            data: result || {},
            ip_address: ipAddress,
            user_agent: userAgent,
            message: 'Department created successfully'
        }

        await logsService.create(logData);
        return result;
    }

    public async update(id: number | any, updateDto: DepartmentUpdateDto, ipAddress: string, userAgent: string, userId: number) {
        const result = await this.departmentRepository.update(updateDto.id, updateDto);
        const logData = {
            actioned_by: userId,
            type: this.module,
            type_id: id,
            action: ACTION.UPDATE,
            data: result || {},
            ip_address: ipAddress,
            user_agent: userAgent,
            message: 'Department updated successfully'
        }

        await logsService.create(logData);
        return result;
    }

    public async delete(id: number | any, ipAddress: string, userAgent: string, userId: number) {
        const result = await this.departmentRepository.delete(id);
        const logData = {
            actioned_by: userId,
            type: this.module,
            type_id: id,
            action: ACTION.DELETE,
            data: 'Department id: ' + id || {},
            ip_address: ipAddress,
            user_agent: userAgent,
            message: 'Department deleted successfully'
        }
        await logsService.create(logData);
        return result;
    }

    public async departmentTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) {
        return await this.departmentRepository.departmentTable(search, limit, offset, sortBy, sortOrder, filters);
    }

    public async departmentList() {
        return await this.departmentRepository.departmentList();
    }
}