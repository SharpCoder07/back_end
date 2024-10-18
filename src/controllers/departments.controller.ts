import { DepartmentService } from "../services/department.service";
import { DepartmentCreateDto } from "../dto/department/department.create.dto";
import { DepartmentUpdateDto } from "../dto/department/department.update.dto";
import { validate } from "class-validator";
import { plainToClass } from "class-transformer";
import { Request, Response } from "express";
import { HttpStatusCode } from "../utils/http.status.code";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { SystemLogsService } from "../services/system.logs.services";
import { ACTION } from "../utils/enum.data";

const logsService = new SystemLogsService();

export class DepartmentsController {
    private module = 'department'
    constructor(private readonly departmentService: DepartmentService) { }
    public async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const { search, limit, offset, sortBy, sortOrder, filters } = req.query || {};
            const result = await this.departmentService.departmentTable(search as string, limit ? parseInt(limit as any) : 10, offset ? parseInt(offset as any) : 0, sortBy as any, sortOrder as any, filters as any);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No departments found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Departments retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async show(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id)
            const result = await this.departmentService.show(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Department not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Department retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async create(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const data = req.body.data || {};
            const departmentCreateDto = plainToClass(DepartmentCreateDto, data);
            const errors = await validate(departmentCreateDto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.departmentService.create(departmentCreateDto);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Department not created");
            }
            const logData = {
                actioned_by: req.user?.id || 1,
                type: this.module,
                action: ACTION.CREATE,
                data: result || {},
                ip_address: req.headers['x-forwarded-for'] || req.ip,
                user_agent: req.headers['user-agent'],
                message: 'Department created successfully'
            }

            await logsService.create(logData);
            return new SuccessResponse(res, HttpStatusCode.CREATED, [], "Department created successfully",);
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async update(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const departmentUpdateDto = plainToClass(DepartmentUpdateDto, { ...data, id: id });
            const errors = await validate(departmentUpdateDto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.departmentService.update(departmentUpdateDto.id, departmentUpdateDto);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Department not found");
            }
            const logData = {
                actioned_by: req.user?.id || 1,
                type: this.module,
                action: ACTION.UPDATE,
                data: result || {},
                ip_address: req.headers['x-forwarded-for'] || req.ip,
                user_agent: req.headers['user-agent'],
                message: 'Department updated successfully'
            }

            await logsService.create(logData);
            return new SuccessResponse(res, HttpStatusCode.OK, [], "Department updated successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async delete(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const result = await this.departmentService.delete(Number(req.params.id));
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Department not found");
            }
            const logData = {
                actioned_by: req.user?.id || 1,
                type: this.module,
                action: ACTION.DELETE,
                data: 'Department id: ' + req.params.id || {},
                ip_address: req.headers['x-forwarded-for'] || req.ip,
                user_agent: req.headers['user-agent'],
                message: 'Department deleted successfully'
            }
            await logsService.create(logData);
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Department deleted successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async departmentList(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const result = await this.departmentService.departmentList();
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Department list not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Department list retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}