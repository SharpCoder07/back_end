import { Request, Response } from "express";
import { CreateSystemLogsDto } from "../dto/systemlog/system.logs.create.dto";
import { SystemLogsService } from "../services/system.logs.services";
import { HttpStatusCode } from "../utils/http.status.code";
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { UpdateSystemLogsDto } from "../dto/systemlog/system.logs.update.dto";

export class SystemLogsController {
    protected systemLogsService: SystemLogsService;

    constructor() {
        this.systemLogsService = new SystemLogsService();
    }
    public async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const { search = '', limit = '10', offset = '0', sortBy = 'id', sortOrder = 'ASC' } = req.query || {};
            const systemLogs = await this.systemLogsService.findAll(search as string, limit ? parseInt(limit as string) : 10, offset ? parseInt(offset as string) : 0, sortBy as string, sortOrder as string);
            if (!systemLogs) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No system logs found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, systemLogs, "System logs retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], "Something went wrong");
        }
    }
    public async create(req: Request, res: Response | any): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const data = req.body.data || {};
            const ipAddress = req.headers['x-forwarded-for'] || req.ip;
            const userAgent = req.headers['user-agent'];
            data.ip_address = ipAddress;
            data.user_agent = userAgent;
            const errors = await validate(plainToClass(CreateSystemLogsDto, data));
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const systemLogs = await this.systemLogsService.create(data);
            if (!systemLogs) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No system logs found");
            }
            return new SuccessResponse(res, HttpStatusCode.CREATED, systemLogs, "System logs created successfully");
        } catch (error: Error | any) {
            console.error(error.message);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], "Something went wrong");
        }
    }
    public async update(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const ipAddress = req.headers['x-forwarded-for'] || req.ip;
            const userAgent = req.headers['user-agent'];
            data.ip_address = ipAddress;
            data.user_agent = userAgent;
            const errors = await validate(plainToClass(UpdateSystemLogsDto, { ...data, id }));
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const systemLogs = await this.systemLogsService.update(id, data);
            if (!systemLogs) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No system logs found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, systemLogs, "System logs updated successfully");
        } catch (error: Error | any) {
            console.error(error.message);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], "Something went wrong");
        }
    }

    public async show(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const result = await this.systemLogsService.show(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No system logs found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "System logs retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], "Something went wrong");
        }
    }
    public async destroy(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const result = await this.systemLogsService.destroy(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No system logs found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "System logs deleted successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], "Something went wrong");
        }
    }
    public async findByTypeAndTypeId(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const type = req.params.type as 'profilings' | 'leads' | 'subscriptions';
            if (!type || !['profilings', 'leads', 'subscriptions'].includes(type)) {
                return new ErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, [], "Please provide a valid module type");
            }
            const id = Number(req.params.id);
            const result = await this.systemLogsService.findByTypeAndTypeId(type, id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No system logs found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "System logs retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], "Something went wrong");
        }
    }
}