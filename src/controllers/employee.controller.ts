import { EmployeeService } from '../services/employee.service';
import { Request, Response } from 'express';
import { CreateEmployeeDto } from '../dtos/employee/employee.create.dto';
import { UpdateEmployeeDto } from '../dtos/employee/employee.updpate.dto';
import { validate, Length } from 'class-validator';
import { plainToClass } from 'class-transformer';
import { HttpStatusCode } from '../shared/httpStatusCode';
import { formatValidationErrors } from '../shared/errorFormatter';

export class EmployeeController {
    protected employeeService: EmployeeService;
    constructor() {
        this.employeeService = new EmployeeService;
    }
    public async show(req: Request, res: Response) {
        try {
            const id = Number(req.params.id)
            const result = await this.employeeService.show(id);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, data: { message: "Employee not found" } });
            }
            return res.status(HttpStatusCode.OK).json({ status: true, data: { message: "Employee retrieved successfully", employee: result } });
        } catch (error: Error | any) {
            res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).send({ status: false, data: { message: error.message } });
        }
    }
    public async create(req: Request, res: Response) {
        try {
            const data = req.body.data || {};
            const employeeCreateDto = plainToClass(CreateEmployeeDto, data);
            const errors = await validate(employeeCreateDto)
            if (errors.length > 0) {
                const errorFormat = formatValidationErrors(errors);
                return res.status(HttpStatusCode.UNPROCESSABLE_ENTITY).json({ status: false, data: { errors: errorFormat } });
            }
            // if (req.file) {
            //     employeeCreateDto.avatar = req.file.path;
            // }
            const result = await this.employeeService.create(employeeCreateDto);
            if (!result) {
                return res.status(HttpStatusCode.BAD_REQUEST).json({ status: false, data: { message: 'Employee not created.' } });
            }
            return res.status(HttpStatusCode.CREATED).json({ status: true, data: { message: 'Employee created successfully. ' } })
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, data: { message: 'Something went wrong', error: error.message } })
        }
    }
    public async update(req:Request, res:Response) {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const employeeUpdateDto = plainToClass(UpdateEmployeeDto, { ...data, id: id });
            const errors = await validate(employeeUpdateDto);
            if (errors.length > 0) {
                const errorFormat = formatValidationErrors(errors);
                return res.status(HttpStatusCode.UNPROCESSABLE_ENTITY).json({ status: false, data: { errors: errorFormat } });
            }
            const result = await this.employeeService.update(employeeUpdateDto.id, employeeUpdateDto);
            if (!result) {
                return res.status(HttpStatusCode.BAD_REQUEST).json({ status: false, data: { message: 'Employee not updated.' } });
            }
            return res.status(HttpStatusCode.OK).json({ status: true, data: { message: 'Employee updated successfully.' } })
        } catch (error:Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, data: { message: 'Something went wrong', error: error.message } })
        }
    }
    public async destroy(req:Request, res:Response) {
       try {
        const id = Number(req.params.id);
        const result = await this.employeeService.destroy(id);
        if (!result) {
            return res.status(HttpStatusCode.BAD_REQUEST).json({ status: false, data: { message: 'Employee not found.' } });
        }
        return res.status(HttpStatusCode.OK).json({ status: true, data: { message: 'Employee deleted successfully.' } })
       } catch (error:Error | any) {
        return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, data: { message: 'Something went wrong', error: error.message } })
       }
    }
    public async employeeTable(req:Request, res:Response) {
        try {
            const { search='', limit, offset, sortBy, sortOrder } = req.body || {};
            const filters:any = req.query.filters || {};
            const result = await this.employeeService.employeeTable(search, limit ? parseInt(limit) : 10, offset ? parseInt(offset) : 0, sortBy, sortOrder, filters);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, data: { message: "Employee not found" } });
            }
            return res.status(HttpStatusCode.OK).json({ status: true, data: { message: "Employee retrieved successfully", employee: result } });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, data: { message: error.message } });
        }
    }
}