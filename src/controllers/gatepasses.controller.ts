import { Request, Response } from "express";
import { HttpStatusCode } from "../utils/http.status.code";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";
import { GatepassCreateDto } from "../dto/gatepass/gatepass.create.dto";
import { GatepassUpdateDto } from "../dto/gatepass/gatepass.update.dto";
import { GatepassService } from "../services/gatepass.service";

const gatepassService = new GatepassService();

export class GatepassesController {
    public index = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const { search, limit, offset, sortBy, sortOrder, filters } = req.query || {};
            const result = await gatepassService.index(search as string, Number(limit as string), Number(offset as string), sortBy as string, sortOrder as string, filters as any);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No gatepasses found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Gatepasses retrieved successfully");
        }
        catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], "Something went wrong" + error.message);
        }
    };

    public show = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const id = Number(req.params.id);
            const result = await gatepassService.show(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No gatepass found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Gatepass retrieved successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], "Something went wrong" + error.message);
        }
    };
    public create = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> => {
        try {
            const data = req.body.data || {};
            const dto = plainToClass(GatepassCreateDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await gatepassService.create(dto);
            return new SuccessResponse(res, HttpStatusCode.CREATED, result, "Gatepass created successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], "Something went wrong" + error.message);
        }
    }
    public update = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> => {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const dto = plainToClass(GatepassUpdateDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await gatepassService.update(id, dto);
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Gatepass updated successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], "Something went wrong" + error.message);
        }
    }
    public destroy = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const id = Number(req.params.id);
            const result = await gatepassService.destroy(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No gatepass found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Gatepass deleted successfully");
        }
        catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], "Something went wrong");
        }
    };
}