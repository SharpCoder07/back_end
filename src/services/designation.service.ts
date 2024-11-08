import { DesignationUpdateDto } from "../dto/designation/designation.update.dto";
import { DesignationRepository } from "../repositories/designation.repository";
import { SystemLogsService } from "../services/system.logs.services";
import { ACTION } from "../utils/enum.data";

const logsService = new SystemLogsService();

export class DesignationService {
    private module = 'department'

    constructor(private readonly designationRepository: DesignationRepository) { }

    public async index() {
        return await this.designationRepository.index();

    }

    public async show(id: number | any) {
        return await this.designationRepository.show(id);

    }

    public async create(data: any, ipAddress: string, userAgent: string, userId: number) {
        const result = await this.designationRepository.create(data);
        const logData = {
            actioned_by: userId,
            type: this.module,
            type_id: result.id,
            action: ACTION.CREATE,
            data: data || {},
            ip_address: ipAddress,
            user_agent: userAgent,
            message: 'Designation created successfully'
        }
        await logsService.create(logData);

        return result;

    }

    public async update(id: number, designationUpdateDto: DesignationUpdateDto, ipAddress: string, userAgent: string, userId: number) {
        const result = await this.designationRepository.update(id, designationUpdateDto);
        const logData = {
            actioned_by: userId,
            type: this.module,
            type_id: id,
            action: ACTION.UPDATE,
            data: designationUpdateDto || {},
            ip_address: ipAddress,
            user_agent: userAgent,
            message: 'Designation updated successfully'
        }
        await logsService.create(logData);
        return result;
    }

    public async delete(id: number | any, ipAddress: string, userAgent: string, userId: number) {
        const result = await this.designationRepository.delete(id);
        const logData = {
            actioned_by: userId,
            type: this.module,
            type_id: id,
            action: ACTION.UPDATE,
            data: 'Designation id: ' + id || {},
            ip_address: ipAddress,
            user_agent: userAgent,
            message: 'Designation deleted successfully'
        }
        await logsService.create(logData);
        return result;
    }
    public async designationTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) {
        return await this.designationRepository.designationTable(search, limit, offset, sortBy, sortOrder, filters);
    }
    public async designationList() {
        return await this.designationRepository.designationList();
    }
}
