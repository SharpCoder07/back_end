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
        const data = req.body.data || {};
        const departmentCreateDto = plainToClass(DepartmentCreateDto, data);
        const errors = await validate(departmentCreateDto);

        if (errors.length > 0) {
            return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
        }

        const { ipAddress, userAgent, userId } = req.metadata;

        try {
            const result = await this.departmentService.create(departmentCreateDto, ipAddress, userAgent, userId);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Department not created");
            }
            return new SuccessResponse(res, HttpStatusCode.CREATED, [], "Department created successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async update(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        const id = Number(req.params.id);
        const data = req.body.data || {};
        const departmentUpdateDto = plainToClass(DepartmentUpdateDto, { ...data, id });

        const errors = await validate(departmentUpdateDto);
        if (errors.length > 0) {
            return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
        }

        const { ipAddress, userAgent, userId } = req.metadata;
        try {
            const result = await this.departmentService.update(departmentUpdateDto.id, departmentUpdateDto, ipAddress, userAgent, userId);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Department not found");
            }

            return new SuccessResponse(res, HttpStatusCode.OK, result, "Department updated successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async delete(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const { ipAddress, userAgent, userId } = req.metadata;
            const result = await this.departmentService.delete(Number(req.params.id), ipAddress, userAgent, userId);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Department not found");
            }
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