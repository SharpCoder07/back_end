import { EmployeeService } from '../services/employee.service';
import { Request, Response } from 'express';
import { CreateEmployeeDto } from '../dto/employee/employee.create.dto';
import { UpdateEmployeeDto } from '../dto/employee/employee.updpate.dto';
import { validate } from 'class-validator';
import { plainToClass } from 'class-transformer';
import { HttpStatusCode } from '../utils/http.status.code';
import { ValidationErrorResponse } from '../responses/validation.error.response';
import { SuccessResponse } from '../responses/success.response';
import { ErrorResponse } from '../responses/error.response';

export class EmployeesController {
    private module = 'employee'
    protected employeeService: EmployeeService;
    constructor() {
        this.employeeService = new EmployeeService;
    }
    public async show(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id)
            const result = await this.employeeService.show(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Employee not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Employee retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async create(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const data = req.body.data || {};
            const employeeCreateDto = plainToClass(CreateEmployeeDto, data);
            const errors = await validate(employeeCreateDto)
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            // if (req.file) {
            //     employeeCreateDto.avatar = req.file.path;
            // }
            const { ipAddress, userAgent, userId } = req.metadata;
            const result = await this.employeeService.create(employeeCreateDto, ipAddress, userAgent, userId);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Employee not created");
            }

            return new SuccessResponse(res, HttpStatusCode.CREATED, result, "Employee created successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async update(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const employeeUpdateDto = plainToClass(UpdateEmployeeDto, { ...data, id: id });
            const errors = await validate(employeeUpdateDto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const { ipAddress, userAgent, userId } = req.metadata;
            const result = await this.employeeService.update(employeeUpdateDto.id, employeeUpdateDto, ipAddress, userAgent, userId);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Employee not found");
            }

            return new SuccessResponse(res, HttpStatusCode.OK, result, "Employee updated successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async destroy(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const { ipAddress, userAgent, userId } = req.metadata;
            const result = await this.employeeService.destroy(id, ipAddress, userAgent, userId);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Employee not found");
            }

            return new SuccessResponse(res, HttpStatusCode.OK, result, "Employee deleted successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async employeeTable(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const { search = '', limit, offset, sortBy, sortOrder, filters } = req.query || {};
            const result = await this.employeeService.employeeTable(search as string, limit ? parseInt(limit as any) : 10, offset ? parseInt(offset as any) : 0, sortBy as string, sortOrder as any, filters as any);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No employees found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Employees retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}