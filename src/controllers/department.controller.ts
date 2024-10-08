import { DepartmentService } from "../services/department.service";
import { DepartmentCreateDto } from "../dtos/department/department.create.dto";
import { DepartmentUpdateDto } from "../dtos/department/department.update.dto";
import { validate } from "class-validator";
import { plainToClass } from "class-transformer";
import { Request, Response } from "express";
import { HttpStatusCode } from "../utils/http.status.code";
import { formatValidationErrors } from "../shared/errorFormatter";

export class DepartmentController {

    constructor(private readonly departmentService: DepartmentService) { }

    public async index(req: Request, res: Response) {
        try {
            const result = await this.departmentService.index();
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, message: "Department not found", data: {  } });
            }
            return res.status(HttpStatusCode.OK).json({ status: true,  message: "Department retrieved successfully", data: { department: result } })
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false,  message: error.message, data: {} });
        }
    }

    public async show(req: Request, res: Response) {
        try {
            const id = Number(req.params.id)
            const result = await this.departmentService.show(id);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, message: "Department not found" , data: { } });
            }
            return res.status(HttpStatusCode.OK).json({ status: true,  message: "Department retrieved successfully", data: result });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false,  message: error.message, data: {} });
        }
    }

    public async create(req: Request, res: Response) {
        try {
            const data = req.body.data || {};
            const departmentCreateDto = plainToClass(DepartmentCreateDto, data);
            const errors = await validate(departmentCreateDto);
            if (errors.length > 0) {
                const formattedErrors = formatValidationErrors(errors);
                return res.status(HttpStatusCode.UNPROCESSABLE_ENTITY).json({ status: false,errors: formattedErrors,  data: {  } });
            }
            const result = await this.departmentService.create(departmentCreateDto);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, message: "Department not created" , data: { } });
            }
            return res.status(HttpStatusCode.CREATED).json({ status: true,  message: "Department created successfully" , data: {} });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false,  message: error.message, data: { } });
        }
    }

    public async update(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const departmentUpdateDto = plainToClass(DepartmentUpdateDto, { ...data, id: id });
            const errors = await validate(departmentUpdateDto);
            if (errors.length > 0) {
                const formattedErrors = formatValidationErrors(errors);
                return res.status(HttpStatusCode.UNPROCESSABLE_ENTITY).json({ status: false, errors: formattedErrors, data: {  } });
            }
            const result = await this.departmentService.update(departmentUpdateDto.id, departmentUpdateDto);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, message: "Department not found", data: { } });
            }
            return res.status(HttpStatusCode.OK).json({ status: true,  message: "Department updated successfully", data: { } });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message: error.message, data: { } });
        }
    }

    public async delete(req: Request, res: Response) {
        try {
            const result = await this.departmentService.delete(Number(req.params.id));
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, message: "Department not found", data: { } });
            }
            return res.status(HttpStatusCode.OK).json({ status: true, message: "Department deleted successfully", data: {  } });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message: error.message, data: { } });
        }
    }

    public async departmentTable(req: Request, res: Response) {
        try {
            const { search, limit, offset, sortBy, sortOrder } = req.body || {};
            const filters:any = req.query.filters || {};
            const result = await this.departmentService.departmentTable(search, limit ? parseInt(limit) : 10, offset ? parseInt(offset) : 0, sortBy, sortOrder, filters);
            return res.status(HttpStatusCode.OK).json({ status: true, data: result });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message: error.message, data: { } });
        }
    }
    public async departmentList(req: Request, res: Response) {
        try {
            const result = await this.departmentService.departmentList();
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, message: "Department not found", data: { } });
            }
            return res.status(HttpStatusCode.OK).json({ status: true, data: result, message: "Department list retrieved successfully" });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message: error.message, data: { } });
        }
    }
}