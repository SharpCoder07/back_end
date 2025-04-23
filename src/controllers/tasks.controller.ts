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
import { LIMIT, OFFSET, TaskAllowedFields } from "../utils/enum.data";

export class TasksController {
    protected taskService: TaskService;
    constructor() {
        this.taskService = new TaskService();
    }

    public async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const { search = '', limit = LIMIT || '10', offset = OFFSET || '0', sortBy = 'id', sortOrder = 'ASC', filters } = req.query || {};
            const tasks = await this.taskService.findAll(search as string, limit ? parseInt(limit as string) : 10, offset ? parseInt(offset as string) : 0, sortBy as string, sortOrder as string, filters as any);
            if (!tasks) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Tasks not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, tasks, "Tasks retrieved successfully");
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
            return new SuccessResponse(res, HttpStatusCode.CREATED, result, "Task created successfully");
        } catch (error: Error | any) {
            return error;
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], "Something went wrong");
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
            const result = await this.taskService.update(id, updateTaskDto);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Task not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Task updated successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async destroy(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = req.params.id;
            const result = await this.taskService.destroy(id, req.body.data);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Task not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Task deleted successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async show(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = req.params.id;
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
            const id = req.params.id;
            const status = req.body.data.status;
            if (!status) {
                return new ErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, [], "The status field is required");
            }
            const result = await this.taskService.changeStatus(id, req.body.data || {});
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Taks not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, [], "Task status changed successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async changePriority(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = req.params.id;
            const priority = req.body.data.priority;
            if (!priority) {
                return new ErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, [], "The priority field is required");
            }
            const result = await this.taskService.changePriority(id, req.body.data);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Task not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, [], "Task priority changed successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async assignTaskToUser(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const taskId = req.params.id;
            const userIds = req.body?.data?.assignee;
            if (!userIds) {
                return new ErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, [], "The assignee field is required");
            }
            const result = await this.taskService.assignTaskToUser(taskId, req.body.data);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Task not assigned");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, [], "Task assigned successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public getListByField = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const { search = '', field } = req.query || {};
            if (!TaskAllowedFields.includes(field as string)) {
                throw new Error("Invalid field name");
            }
            const result = await this.taskService.getListByField(search as string, field as string);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], `Subscription ${field} not found`);
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, `${field} list retrieved successfully`);
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

}