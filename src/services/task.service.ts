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
    public async create(data: any) {
        const result = await this.taskRepository.create({...data, created_by: data.user.id});
        const logData = {
            actioned_by: data.user.id,
            type: this.module,
            type_id: result.id,
            action: ACTION.CREATE,
            data: data || {},
            ip_address: data.ipAddress,
            user_agent: data.userAgent,
            message: 'Task created successfully'
        }
        await logsService.create(logData);
        return result;
    }
<<<<<<< HEAD
    public async update(id: number | any, data: any) {
=======
    public async update(id: number, data:any) {
>>>>>>> 31ac58c434cc0640f06169d2e7af96b7d7d51f79
        const result = await this.taskRepository.update(id, data);
        const logData = {
            actioned_by: data.user.id,
            type: this.module,
            type_id: id,
            action: ACTION.UPDATE,
            data: data || {},
            ip_address: data.ipAddress,
            user_agent: data.userAgent,
            message: 'Task updated successfully'
        }
        await logsService.create(logData);
        return result;
    }
<<<<<<< HEAD
    public async destroy(id: number | any, data: any) {
        const result = await this.taskRepository.destroy(id);
=======
    public async destroy(id: number, data:any) {
        const result = await this.taskRepository.destroy(id,);
>>>>>>> 31ac58c434cc0640f06169d2e7af96b7d7d51f79
        const logData = {
            actioned_by: data.user.id,
            type: this.module,
            type_id: id,
            action: ACTION.DELETE,
            data: "Task id: " + id || {},
            ip_address: data.ipAddress,
            user_agent: data.userAgent,
            message: 'Task deleted successfully'
        }
        await logsService.create(logData);
        return result;
    }
    public async taskTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) {
        return await this.taskRepository.taskTable(search, limit, offset, sortBy, sortOrder, filters);
    }
    public async changeStatus(id: number | any, data: any) {
        const result = await this.taskRepository.changeStatus(id, data.status);
        const logData = {
            actioned_by: data.user.id,
            type: this.module,
            type_id: id,
            action: ACTION.UPDATE,
            data: "Task id: " + id + "Status: " + status || {},
            ip_address: data.ipAddress,
            user_agent: data.userAgent,
            message: 'Task status changed to ' + status
        }
        await logsService.create(logData);
        return result;
    }
    public async changePriority(id: number, data: any) {
        const result = await this.taskRepository.changePriority(id, data.priority);
        const logData = {
            actioned_by: data.user.id,
            type: this.module,
            type_id: id,
            action: ACTION.UPDATE,
            data: "Task id: " + id + "Priority: " + data.priority || {},
            ip_address: data.ipAddress,
            user_agent: data.userAgent,
            message: 'Task priority changed to ' + data.priority
        }
        await logsService.create(logData);
        return result;
    }
}