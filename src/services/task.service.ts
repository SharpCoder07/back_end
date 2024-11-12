import { TaskRepository } from "../repositories/task.repository";
import { SystemLogsService } from "../services/system.logs.services";
import { ACTION } from "../utils/enum.data";

const logsService = new SystemLogsService();

export class TaskService {
    private module = 'task'

    private taskRepository: TaskRepository;
    constructor() {
        this.taskRepository = new TaskRepository();
    }
    public async show(id: number | any) {
        return await this.taskRepository.show(id);
    }
    public async create(data: any, ipAddress:string, userAgent: string, userId: number) {
        const result = await this.taskRepository.create({...data, created_by: userId});
        const logData = {
            actioned_by: userId,
            type: this.module,
            type_id: result.id,
            action: ACTION.CREATE,
            data: data || {},
            ip_address: ipAddress,
            user_agent: userAgent,
            message: 'Task created successfully'
        }
        await logsService.create(logData);
        return result;
    }
    public async update(id: number | any, data: any, ipAddress:string, userAgent: string, userId: number) {
        const result = await this.taskRepository.update(id, data);
        const logData = {
            actioned_by: userId,
            type: this.module,
            type_id: id,
            action: ACTION.UPDATE,
            data: data || {},
            ip_address: ipAddress,
            user_agent: userAgent,
            message: 'Task updated successfully'
        }
        await logsService.create(logData);
        return result;
    }
    public async destroy(id: number | any, ipAddress:string, userAgent: string, userId: number) {
        const result = await this.taskRepository.destroy(id);
        const logData = {
            actioned_by: userId,
            type: this.module,
            type_id: id,
            action: ACTION.DELETE,
            data: "Task id: " + id || {},
            ip_address: ipAddress,
            user_agent: userAgent,
            message: 'Task deleted successfully'
        }
        await logsService.create(logData);
        return result;
    }
    public async taskTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) {
        return await this.taskRepository.taskTable(search, limit, offset, sortBy, sortOrder, filters);
    }
    public async changeStatus(id: number | any, status: string, ipAddress:string, userAgent: string, userId: number) {
        const result = await this.taskRepository.changeStatus(id, status);
        const logData = {
            actioned_by: userId,
            type: this.module,
            type_id: id,
            action: ACTION.UPDATE,
            data: "Task id: " + id + "Status: " + status || {},
            ip_address: ipAddress,
            user_agent: userAgent,
            message: 'Task status changed to ' + status
        }
        await logsService.create(logData);
        return result;
    }
    public async changePriority(id: number, priority: string, ipAddress:string, userAgent: string, userId: number) {
        const result = await this.taskRepository.changePriority(id, priority);
        const logData = {
            actioned_by: userId,
            type: this.module,
            type_id: id,
            action: ACTION.UPDATE,
            data: "Task id: " + id + "Priority: " + priority || {},
            ip_address: ipAddress,
            user_agent: userAgent,
            message: 'Task priority changed to ' + priority
        }
        await logsService.create(logData);
        return result;
    }
}