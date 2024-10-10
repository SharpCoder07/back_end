import { Request, Response } from "express";
import { CreateSystemLogsDto } from "../dto/systemlogs/system.logs.create.dto";
import { SystemLogsService } from "../services/system.logs.services";
import { HttpStatusCode } from "../utils/http.status.code";
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";

export class SystemLogsController {
    protected systemLogsService: SystemLogsService;

    constructor() {
        this.systemLogsService = new SystemLogsService();
    }
    public async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const systemLogs = await this.systemLogsService.index();
            if (!systemLogs) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No system logs found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, systemLogs, "System logs retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], "Something went wrong");
        }
    }
    
}