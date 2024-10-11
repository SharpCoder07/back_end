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


export class DesignationsController {
    constructor(private readonly designationService: DesignationService) { }

    public async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const { search='', limit, offset, sortBy, sortOrder, filters } = req.query || {};
            const result = await this.designationService.designationTable(search as string, limit ? parseInt(limit as any) : 10, offset ? parseInt(offset as any) : 0, sortBy as string, sortOrder as any, filters as any);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No designation found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Designation retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async show(req: Request, res: Response) {
        try {
            const id = Number(req.params.id)
            const result = await this.designationService.show(id);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, message: "Designation not found" , data: {} });
            }
            return res.status(HttpStatusCode.OK).json({ status: true,  message: "Designation retrieved successfully", data: result });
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
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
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
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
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

    public async designationList(req: Request, res: Response) {
        try {
            const result = await this.designationService.designationList();
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false,  message: "Designation not found", data: { } });
            }
            return res.status(HttpStatusCode.OK).json({ status: true,  message: "Designation list retrieved successfully", data: result });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message: error.message , data: {} });
        }
    }
}