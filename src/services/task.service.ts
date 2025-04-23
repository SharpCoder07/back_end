import { TaskRepository } from "../repositories/task.repository";
import { SystemLogsService } from "../services/system.logs.services";
import { ACTION } from "../utils/enum.data";
import { log } from "../config/logger.config";
import { Task } from "../models/task";
import { BaseService } from "./base.service";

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
        try {
            let userId = data?.user?.id
            data.created_by = userId
            const result = await this.taskRepository.create(data);
            if (!result) {
                throw new Error("Task not created");
            } else {
                const logData = {
                    actioned_by: userId,
                    type: this.module,
                    type_id: result.id,
                    action: ACTION.CREATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Task created successfully'
                }
                await logsService.create(logData);
            }
            return result;
        } catch (error: any) {
            log.error("Error in TaskService create method", error);
            throw new Error(error.message);
        }
    }
    public async update(id: number, data: any) {
        try {
            const result = await this.taskRepository.update(id, data);
            if (!result) {
                throw new Error("Task not found");
            } else {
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
            }
            return result;
        } catch (error: any) {
            log.error("Error in TaskService update method", error);
            throw new Error(error.message);
        }
    }
    public async destroy(id: number | string, data: any) {
        try {
            const result = await this.taskRepository.destroy(id,);
            if (!result) {
                throw new Error("Task not found");
            } else {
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
            }
            return result;
        } catch (error: any) {
            log.error("Error in TaskService destroy method", error);
            throw new Error(error.message);
        }
    }
    public async findAll(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) {
        return await this.taskRepository.findAll(search, limit, offset, sortBy, sortOrder, filters);
    }
    public async changeStatus(id: number | string, data: any) {
        try {
            const result = await this.taskRepository.changeStatus(id, data.status);
            if (!result) {
                throw new Error("Task not found");
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.UPDATE,
                    data: "Task id: " + id + "Status: " + data.status || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Task status changed to ' + data.status
                }
                await logsService.create(logData);
            }
            return result;
        } catch (error: any) {
            log.error("Error in TaskService changeStatus method", error);
            throw new Error(error.message);
        }
    }
    public async changePriority(id: number | string, data: any) {
        try {
            const result = await this.taskRepository.changePriority(id, data.priority);
            if (!result) {
                return false;
            } else {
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
        } catch (error: any) {
            log.error("Error in TaskService changePriority method", error);
            throw new Error(error.message);
        }
    }

    public async assignTaskToUser(taskId: number | string, data: any) {
        try {
            const result = await this.taskRepository.assignTaskToUser(taskId, data.assignee);
            if (!result) {
                return false;
            }
            const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: taskId,
                action: ACTION.ASSIGN,
                data: "Task id: " + taskId + " Assignee: " + data.assignee || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: "Task " + taskId + " assigned to " + data.assignee
            }
            await logsService.create(logData);
            return true;
        } catch (error: any) {
            log.error("Error in TaskService assignTaskToUser method", error);
            throw new Error(error.message);
        }
    }

    public async getListByField(field: string, nameField: string) {
        try {
            const model = Task;
            const result = await BaseService.getListByField(model, field, nameField);
            if (!result) {
                return false;
            }
            return result;
        } catch (error: any) {
            log.error("Error in SubscriptionTicketService getListByField method", error);
            throw new Error(error.message);
        }
    }
}