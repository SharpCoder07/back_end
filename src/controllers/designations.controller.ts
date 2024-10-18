import { DesignationService } from "../services/designation.service";
import { Request, Response } from "express";
import { DesignationCreateDto } from '../dto/designation/designation.create.dto';
import { DesignationUpdateDto } from '../dto/designation/designation.update.dto';
import { validate } from "class-validator";
import { plainToClass } from "class-transformer";
import { HttpStatusCode } from "../utils/http.status.code";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { SystemLogsService } from "../services/system.logs.services";
import { ACTION } from "../utils/enum.data";

const logsService = new SystemLogsService();

export class DesignationsController {
    private module = 'designation'
    constructor(private designationService: DesignationService) { }

    public async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const { search = '', limit, offset, sortBy, sortOrder, filters } = req.query || {};
            const result = await this.designationService.designationTable(search as string, limit ? parseInt(limit as any) : 10, offset ? parseInt(offset as any) : 0, sortBy as string, sortOrder as any, filters as any);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No designation found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Designation retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async show(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id)
            const result = await this.designationService.show(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Designation not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Designation retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async create(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const data = req.body.data || {};
            const designationCreateDto = plainToClass(DesignationCreateDto, data);
            const errors = await validate(designationCreateDto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.designationService.create(designationCreateDto);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Designation not created");
            }
            const logData = {
                actioned_by: req.user?.id || 1,
                type: this.module,
                action: ACTION.CREATE,
                data: req.body?.data || {},
                ip_address: req.headers['x-forwarded-for'] || req.ip,
                user_agent: req.headers['user-agent'],
                message: 'Designation created successfully'
            }
            await logsService.create(logData);
            return new SuccessResponse(res, HttpStatusCode.CREATED, result, "Designation created successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async update(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const designationUpdateDto = plainToClass(DesignationUpdateDto, { ...data, id: id });
            const errors = await validate(designationUpdateDto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.designationService.update(designationUpdateDto.id, designationUpdateDto);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Designation not found");
            }
            const logData = {
                actioned_by: req.user?.id || 1,
                type: this.module,
                action: ACTION.UPDATE,
                data: req.body?.data || {},
                ip_address: req.headers['x-forwarded-for'] || req.ip,
                user_agent: req.headers['user-agent'],
                message: 'Designation updated successfully'
            }
            await logsService.create(logData);
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Designation updated successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async delete(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const result = await this.designationService.delete(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Designation not found");
            }
            const logData = {
                actioned_by: req.user?.id || 1,
                type: this.module,
                action: ACTION.UPDATE,
                data: 'Designation id: ' + req.params.id || {},
                ip_address: req.headers['x-forwarded-for'] || req.ip,
                user_agent: req.headers['user-agent'],
                message: 'Designation deleted successfully'
            }
            await logsService.create(logData);
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Designation deleted successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async designationList(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const result = await this.designationService.designationList();
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Designation list not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Designation list retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}