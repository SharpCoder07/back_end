import { DesignationService } from "../services/designation.service";
import { Request, Response } from "express";
import { DesignationCreateDto } from '../dtos/designation/designation.create.dto';
import { DesignationUpdateDto } from '../dtos/designation/designation.update.dto';
import { validate } from "class-validator";
import { plainToClass } from "class-transformer";
import { HttpStatusCode } from "../shared/httpStatusCode";
import { formatValidationErrors } from "../shared/errorFormatter";


export class DesignationController {
    constructor(private readonly designationService: DesignationService) { }

    public async index(req: Request, res: Response) {
        try {
            const result = await this.designationService.index();
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, message: "Designation not found" , data: {} });
            }
            return res.status(HttpStatusCode.OK).json({ status: true,  message: "Designation retrieved successfully", data: { designation: result } })
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message: error.message , data: {} });
        }
    }

    public async show(req: Request, res: Response) {
        try {
            const id = Number(req.params.id)
            const result = await this.designationService.show(id);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, message: "Designation not found" , data: {} });
            }
            return res.status(HttpStatusCode.OK).json({ status: true,  message: "Designation retrieved successfully", data: { designation: result } });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false,  message: error.message, data: { } });
        }
    }

    public async create(req: Request, res: Response) {
        try {
            const data = req.body.data || {};
            const designationCreateDto = plainToClass(DesignationCreateDto, data);
            const errors = await validate(designationCreateDto);
            if (errors.length > 0) {
                const formattedErrors = formatValidationErrors(errors);
                return res.status(HttpStatusCode.UNPROCESSABLE_ENTITY).json({ status: false, data: { errors: formattedErrors } });
            }
            const result = await this.designationService.create(designationCreateDto);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false,  message: "Designation not created", data: { } });
            }
            return res.status(HttpStatusCode.CREATED).json({ status: true, message: "Designation created successfully", data: { } });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message: error.message, data: { } });
        }
    }

    public async update(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const designationUpdateDto = plainToClass(DesignationUpdateDto, { ...data, id: id });
            const errors = await validate(designationUpdateDto);
            if (errors.length > 0) {
                const formattedErrors = formatValidationErrors(errors);
                return res.status(HttpStatusCode.UNPROCESSABLE_ENTITY).json({ status: false, errors: formattedErrors, data: {  } });
            }
            const result = await this.designationService.update(designationUpdateDto.id, designationUpdateDto);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, message: "Designation not found", data: { } });
            }
            return res.status(HttpStatusCode.OK).json({ status: true, message: "Designation updated successfully", data: { } });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message: error.message, data: { } });
        }
    }

    public async delete(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);
            const result = await this.designationService.delete(id);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, message: "Designation not found", data: { } });
            }
            return res.status(HttpStatusCode.OK).json({ status: true,  message: "Designation deleted successfully" , data: {} });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message: error.message, data: { } });
        }
    }
    public async getDesignationTable(req: Request, res: Response) {
        try {
            const { search='', limit, offset, sortBy, sortOrder } = req.body || {};
            const filters:any = req.query.filters || {};
            const result = await this.designationService.designationTable(search, limit ? parseInt(limit) : 10, offset ? parseInt(offset) : 0, sortBy, sortOrder, filters);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false,  message: "Designation not found", data: { } });
            }
            return res.status(HttpStatusCode.OK).json({ status: true,  message: "Designation retrieved successfully", data: { data: {designation: result} } });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message: error.message , data: {} });
        }
    }
    public async designationList(req: Request, res: Response) {
        try {
            const result = await this.designationService.designationList();
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false,  message: "Designation not found", data: { } });
            }
            return res.status(HttpStatusCode.OK).json({ status: true,  message: "Designation retrieved successfully", data: { designation: result } });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message: error.message , data: {} });
        }
    }
}