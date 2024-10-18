import { LeadService } from "../services/lead.service";
import { Request, Response } from "express";
import { HttpStatusCode } from '../utils/http.status.code';
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";
import { CreateLeadDto } from "../dto/lead/lead.create.dto";
import { UpdateLeadDto } from "../dto/lead/lead.update.dto";
import { ValidationErrorResponse } from '../responses/validation.error.response';
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { SystemLogsService } from "../services/system.logs.services";
import { ACTION } from "../utils/enum.data";
const logsService = new SystemLogsService();

export class LeadsController {
    private module = 'lead';
    constructor(protected leadService: LeadService) { }

    public async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const { search = '', limit = '10', offset = '0', sortBy = 'id', sortOrder = 'ASC', filters } = req.query || {};

            const result = await this.leadService.getLeadTable(search as string, limit ? parseInt(limit as string,) : 10, offset ? parseInt(offset as string) : 0, sortBy as string, sortOrder as string, filters as any);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, 'Leads not found', "");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Leads retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, 'Something went wrong', error.message);
        }
    }

    public async show(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = parseInt(req.params.id);
            const result = await this.leadService.show(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, 'Lead not found', "");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Lead retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, 'Something went wrong', error.message);
        }
    }

    public async create(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const data = plainToClass(CreateLeadDto, (req.body.data || {}));
            const errors = await validate(data);

            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.leadService.create(data);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, 'Lead not created', "");
            }
            // log will create here
            const logData = {
                actioned_by: req.user?.id || 1,
                type: this.module,
                action: ACTION.CREATE,
                data: req.body.data || {},
                ip_address: req.headers['x-forwarded-for'] || req.ip,
                user_agent: req.headers['user-agent'],
                message: 'Lead created successfully.'
            }

            await logsService.create(logData);
            return new SuccessResponse(res, HttpStatusCode.CREATED, result, "Lead created successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, 'Something went wrong', error.message);
        }
    }

    public async update(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const leadDto = plainToClass(UpdateLeadDto, { ...data, id: id });
            const errors = await validate(leadDto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.leadService.update(id, data);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, 'Lead not found', "");
            }
            const logData = {
                actioned_by: req.user?.id || 1,
                type: this.module,
                action: ACTION.UPDATE,
                data: req.body.data || {},
                ip_address: req.headers['x-forwarded-for'] || req.ip,
                user_agent: req.headers['user-agent'],
                message: 'Lead updated successfully.'
            }

            await logsService.create(logData);

            return new SuccessResponse(res, HttpStatusCode.OK, result, "Lead updated successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, 'Something went wrong', error.message);
        }
    }

    public async delete(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = parseInt(req.params.id);
            const result = await this.leadService.delete(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Lead not found");
            }
            const logData = {
                actioned_by: req.user?.id || 1,
                type: this.module,
                action: ACTION.DELETE,
                data: "Lead ID: " + id || {},
                ip_address: req.headers['x-forwarded-for'] || req.ip,
                user_agent: req.headers['user-agent'],
                message: 'Lead deleted successfully.'
            }

            await logsService.create(logData);
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Lead deleted successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, 'Something went wrong', error.message);
        }
    }
    public async uploadFile(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            if (!req.file) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "File field is required");
            }
            const response = await this.leadService.uploadFile(req.file.path);
            if (!response) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "File not uploaded");
            }
            const logData = {
                actioned_by: req.user?.id || 1,
                type: this.module,
                action: ACTION.UPLOAD,
                data: response || {},
                ip_address: req.headers['x-forwarded-for'] || req.ip,
                user_agent: req.headers['user-agent'],
                message: 'File uploaded successfully.'
            }
            
            await logsService.create(logData);
            return new SuccessResponse(res, HttpStatusCode.CREATED, response, "File uploaded successfully");
        } catch (error: Error | any) {
            console.error('Error during file upload:', error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}