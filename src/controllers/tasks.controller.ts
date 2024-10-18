import { TaskService } from "../services/task.service";
import { Request, Response } from "express";
import { CreateTaskDto } from "../dto/task/task.create.dto";
import { UpdateTaskDto } from "../dto/task/task.update.dto";
import { HttpStatusCode } from "../utils/http.status.code";
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { SystemLogsService } from "../services/system.logs.services";
import { ACTION } from "../utils/enum.data";

const logsService = new SystemLogsService();

export class TasksController {
    private module = 'task'
    protected taskService: TaskService;
    constructor() {
        this.taskService = new TaskService();
    }

    public async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const { search = '', limit = '10', offset = '0', sortBy = 'id', sortOrder = 'ASC', filters } = req.query || {};
            const tasks = await this.taskService.taskTable(search as string, limit ? parseInt(limit as string) : 10, offset ? parseInt(offset as string) : 0, sortBy as string, sortOrder as string, filters as any);
            if (!tasks) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Tasks not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, tasks, "Tasks created successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async create(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const data = req.body.data || {};
            const createTaskDto = plainToClass(CreateTaskDto, data);
            const errors = await validate(createTaskDto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.taskService.create(createTaskDto);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Task not created");
            }
            const logData = {
                actioned_by: req.user.id,
                type: this.module,
                action: ACTION.CREATE,
                data: req.body?.data || {},
                ip_address: req.headers['x-forwarded-for'] || req.ip,
                user_agent: req.headers['user-agent'],
                message: 'Task created successfully'
            }
            await logsService.create(logData);
            return new SuccessResponse(res, HttpStatusCode.CREATED, result, "Task created successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async update(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const updateTaskDto = plainToClass(UpdateTaskDto, { ...data, id });
            const errors = await validate(updateTaskDto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.taskService.update(updateTaskDto.id, updateTaskDto);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Task not found");
            }
            const logData = {
                actioned_by: req.user.id,
                type: this.module,
                action: ACTION.UPDATE,
                data: req.body?.data || {},
                ip_address: req.headers['x-forwarded-for'] || req.ip,
                user_agent: req.headers['user-agent'],
                message: 'Task updated successfully'
            }
            await logsService.create(logData);
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Task updated successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async destroy(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const result = await this.taskService.destroy(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Task not found");
            }
            const logData = {
                actioned_by: req.user?.id || 1,
                type: this.module,
                action: ACTION.DELETE,
                data: "Task id: " + id || {},
                ip_address: req.headers['x-forwarded-for'] || req.ip,
                user_agent: req.headers['user-agent'],
                message: 'Task deleted successfully'
            }
            await logsService.create(logData);
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Task deleted successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async show(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const result = await this.taskService.show(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Task not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Task retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async changeStatus(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const status = req.body.status;
            if (!status) {
                return new ErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, [], "The status field is required");
            }
            const result = await this.taskService.changeStatus(id, status);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Task not found");
            }
            const logData = {
                actioned_by: req.user?.id || 1,
                type: this.module,
                action: ACTION.UPDATE,
                data: "Task id: " + id + "Status: " + status || {},
                ip_address: req.headers['x-forwarded-for'] || req.ip,
                user_agent: req.headers['user-agent'],
                message: 'Task status changed to ' + status
            }
            await logsService.create(logData);
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Task status changed successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async changePriority(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const priority = req.body.priority;
            if (!priority) {
                return new ErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, [], "The priority field is required");
            }
            const result = await this.taskService.changePriority(id, priority);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Task not found");
            }
            const logData = {
                actioned_by: req.user?.id || 1,
                type: this.module,
                action: ACTION.UPDATE,
                data: "Task id: " + id + "Priority: " + priority || {},
                ip_address: req.headers['x-forwarded-for'] || req.ip,
                user_agent: req.headers['user-agent'],
                message: 'Task priority changed to ' + priority
            }
            await logsService.create(logData);
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Task priority changed successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}