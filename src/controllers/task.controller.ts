import { TaskService } from "../services/task.service";
import { Request, Response } from "express";
import { CreateTaskDto } from "../dtos/task/task.create.dto";
import { UpdateTaskDto } from "../dtos/task/task.update.dto";
import { HttpStatusCode } from "../utils/http.status.code";
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";
import { formatValidationErrors } from "../shared/errorFormatter";

export class TaskController {
    protected taskService: TaskService;
    constructor() {
        this.taskService = new TaskService();
    }

    public async index(req: Request, res: Response) {
        try {
            const tasks = await this.taskService.index();
            return res.status(HttpStatusCode.OK).json({ status: true, data: { tasks: tasks } });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, data: { error: error.message } });
        }
    }

    public async create(req: Request, res: Response) {
        try {
            const data = req.body.data || {};
            const createTaskDto = plainToClass(CreateTaskDto, data);
            const errors = await validate(createTaskDto);
            if (errors.length > 0) {
                const formattedErrors = formatValidationErrors(errors);
                return res.status(HttpStatusCode.UNPROCESSABLE_ENTITY).json({ status: false, errors: formattedErrors , data: { } });
            }
            const result = await this.taskService.create(createTaskDto);
            if (!result) {
                return res.status(HttpStatusCode.BAD_REQUEST).json({ status: false,  message: "Task not created", data: { } });
            }
            return res.status(HttpStatusCode.CREATED).json({ status: true, message: "Task created successfully" , data: { } });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, error: error.message, data: { } });
        }
    }

    public async update(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const updateTaskDto = plainToClass(UpdateTaskDto, { ...data, id });
            const errors = await validate(updateTaskDto);
            if (errors.length > 0) {
                const formattedErrors = formatValidationErrors(errors);
                return res.status(HttpStatusCode.UNPROCESSABLE_ENTITY).json({ status: false, errors: formattedErrors, data: {  } });
            }
            const result = await this.taskService.update(updateTaskDto.id, updateTaskDto);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, message: "Task not found" , data: { } });
            }
            return res.status(HttpStatusCode.OK).json({ status: true, message: "Task updated successfully", data: { } });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, error: error.message, data: {  } });
        }
    }
    public async destroy(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);
            const result = await this.taskService.destroy(id);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, message: "Task not found", data: { } });
            }
            return res.status(HttpStatusCode.OK).json({ status: true,  message: "Task deleted successfully" , data: {} });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, error: error.message, data: { } });
        }
    }
    public async show(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);
            const result = await this.taskService.show(id);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, message: "Task not found", data: {  } });
            }
            return res.status(HttpStatusCode.OK).json({ status: true, data: result, message: "Task retrieved successfully"  });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, error: error.message, message: "Something went wrong", data: { } });
        }
    }
    public async taskTable(req: Request, res: Response) {
        try {
            const { search = '', limit, offset, sortBy, sortOrder } = req.body || {};
            const filters: any = req.query.filters || {};
            const tasks = await this.taskService.taskTable(search, limit ? parseInt(limit) : 10, offset ? parseInt(offset) : 0, sortBy, sortOrder, filters);
            return res.status(HttpStatusCode.OK).json({ status: true, data: tasks  });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, error: error.message, data: { } });
        }
    }
    public async changeStatus(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);
            const status = req.body.status;
            if (!status) {
                return res.status(HttpStatusCode.UNPROCESSABLE_ENTITY).json({ status: false, error: "The status field is required" });
            }
            const result = await this.taskService.changeStatus(id, status);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, message: "Task not found"  });
            }
            return res.status(HttpStatusCode.OK).json({ status: true, message: "Task status changed successfully", data: { } });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, error: error.message, data: {  } });
        }
    }
    public async changePriority(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);
            const priority = req.body.priority;
            if (!priority) {
                return res.status(HttpStatusCode.UNPROCESSABLE_ENTITY).json({ status: false, message: "The priority field is required", data: { } });
            }
            const result = await this.taskService.changePriority(id, priority);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, message: "Task not found", data: { } });
            }
            return res.status(HttpStatusCode.OK).json({ status: true, message: "Task priority changed successfully" , data: { } });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, error: error.message, data: { } });
        }
    }
}