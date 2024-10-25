import { CallLogsService } from "../services/calllogs.service";
import { Request, Response } from "express";
import { CreateCallLogsDto } from "../dto/calllogs/calllogs.create.dto";
import { UpdateCallLogsDto } from "../dto/calllogs/calllogs.update.dto";
import { validate } from "class-validator";
import { plainToClass } from "class-transformer";
import { HttpStatusCode } from "../utils/http.status.code";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";

export class CallLogsController {
    private callLogsService: CallLogsService;
    constructor() {
        this.callLogsService = new CallLogsService();
    }
    public async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const { search = '', limit = '10', offset = '0', sortBy = 'id', sortOrder = 'ASC' } = req.query || {};
            const result = await this.callLogsService.index(search as string, limit ? parseInt(limit as string) : 10, offset ? parseInt(offset as string) : 0, sortBy as string, sortOrder as string);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No call logs found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Call logs retrieved successfully");
        }
        catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async create(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
        const data = req.body.data || {};
        const { userId } = req.metadata;
        const dto = plainToClass(CreateCallLogsDto, { ...data, called_by: userId });
        const errors = await validate(dto);
        if (errors.length > 0) {
            return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
        }
        const result = await this.callLogsService.create(dto);
        if (!result) {
            return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Call logs not created");
        }
        return new SuccessResponse(res, HttpStatusCode.CREATED, result, "Call logs created successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async update(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const { userId } = req.metadata;
            const dto = plainToClass(UpdateCallLogsDto, { ...data, id: id, called_by: userId });
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.callLogsService.update(dto.id, dto);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Call logs not updated");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Call logs updated successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async show(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const result = await this.callLogsService.show(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No call logs found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Call logs retrieved successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async destroy(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const result = await this.callLogsService.destroy(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No call logs found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Call logs deleted successfully");

        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], "Something went wrong");
        }
    }

    public async findByModule(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const type = req.params.type as 'profilings' | 'leads';
            if (!type || !['profilings', 'leads'].includes(type)) {
                return new ErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, [], "Invalid type");
            }
            const id = Number(req.params.id);
            const result = await this.callLogsService.findByModule(type, id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No call logs found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Call logs retrieved successfully");
        } catch (error) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], "Something went wrong");
        }
    }
}