import { Request, Response } from "express";
import { FieldVisitService } from "../services/field.visit.service";
import { HttpStatusCode } from "../utils/http.status.code";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { validate } from "class-validator";
import { plainToClass } from "class-transformer";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { CreateFieldVisitDto } from "../dto/field-visit/create.field.visit.dto";
import { UpdateFieldVisitDto } from "../dto/field-visit/update.field.visit.dto";
import { log } from "../config/logger.config";
import { AssignDto } from "../dto/field-visit/assign.dto";
import { FieldVisitAllowedFields } from "../utils/enum.data";
import { UpdateCoWorkerDto } from "../dto/field-visit/update.co-worker.dto";
import { StatusChangeFieldVisitDto } from "../dto/field-visit/status.change.field.visit.dto";

export class FieldVisitsController {
    private fieldVisitService: FieldVisitService;

    constructor() {
        this.fieldVisitService = new FieldVisitService();
    }

    public index = async (req: Request, res: Response) => {
        try {
            const attributes = req.query || {};
            attributes.user = req?.user;
            const fieldVisits = await this.fieldVisitService.findAll(attributes);
            return new SuccessResponse(res, HttpStatusCode.OK, fieldVisits, 'Field Visits retrieved successfully');
        } catch (error: any) {
            console.error("Error in getting field visits", error);
            log.error("Error in getting field visits", error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public show = async (req: Request, res: Response) => {
        try {
            const id = Number(req.params.id);
            const fieldVisit = await this.fieldVisitService.get(id);
            return new SuccessResponse(res, HttpStatusCode.OK, fieldVisit, 'Field Visit retrieved successfully');
        } catch (error: any) {
            console.error("Error in getting field visit", error);
            log.error("Error in getting field visit", error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public getByUserId = async (req: Request, res: Response) => {
        try {
            const id = Number(req.params.id);
            const fieldVisits = await this.fieldVisitService.getByUserId(id);
            return new SuccessResponse(res, HttpStatusCode.OK, fieldVisits, 'Field Visits retrieved successfully');
        } catch (error: any) {
            console.error("Error in getting field visit", error);
            log.error("Error in getting field visit", error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public create = async (req: Request, res: Response) => {
        try {
            const data = req.body.data || {};
            const createFieldVisitDto = plainToClass(CreateFieldVisitDto, data);
            const errors = await validate(createFieldVisitDto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const fieldVisit = await this.fieldVisitService.create(createFieldVisitDto);
            if (!fieldVisit) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Field Visit not created");
            }
            return new SuccessResponse(res, HttpStatusCode.CREATED, fieldVisit, "Field Visit created successfully");
        } catch (error: any) {
            console.error("Error in creating field visit", error);
            log.error("Error in creating field visit", error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public update = async (req: Request, res: Response) => {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const updateFieldVisitDto = plainToClass(UpdateFieldVisitDto, { ...data, id: id });
            const errors = await validate(updateFieldVisitDto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const fieldVisit = await this.fieldVisitService.update(id, updateFieldVisitDto);
            if (!fieldVisit) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Field Visit not updated");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, fieldVisit, "Field Visit updated successfully");
        } catch (error: any) {
            console.error("Error in updating field visit", error);
            log.error("Error in updating field visit", error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public delete = async (req: Request, res: Response) => {
        try {
            const id = Number(req.params.id);
            const fieldVisit = await this.fieldVisitService.delete(id, req.body.data || {});
            if (!fieldVisit) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Field Visit not deleted");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, fieldVisit, "Field Visit deleted successfully");
        } catch (error: any) {
            console.error("Error in deleting field visit", error);
            log.error("Error in deleting field visit", error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public assign = async (req: Request, res: Response) => {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const dto = plainToClass(AssignDto, { ...data, id: id });
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const fieldVisit = await this.fieldVisitService.assign(id, dto);
            if (!fieldVisit) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Field Visit not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, fieldVisit, "Field Visit assigned successfully");
        } catch (error: any) {
            console.error("Error in assigning field visit", error);
            log.error("Error in assigning field visit", error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public changeStatus = async (req: Request, res: Response) => {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const dto = plainToClass(StatusChangeFieldVisitDto, { ...data, id: id });
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const fieldVisit = await this.fieldVisitService.changeStatus(id, dto);
            if (!fieldVisit) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Field Visit not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, fieldVisit, "Field Visit status changed successfully");
        } catch (error: any) {
            console.error("Error in changing field visit status", error);
            log.error("Error in changing field visit status", error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public getListByField = async (req: Request, res: Response) => {
        try {
            const { search = '', field } = req.query;
            if (!FieldVisitAllowedFields.includes(field as string)) {
                throw new Error("Invalid field name");
            }
            const result = await this.fieldVisitService.getListByField(search as string, field as string);
            return new SuccessResponse(res, HttpStatusCode.OK, result, 'Field Visits retrieved successfully');
        } catch (error: any) {
            console.error("Error in getting field visits by field", error);
            log.error("Error in getting field visits by field", error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public getByCustomerId = async (req: Request, res: Response) => {
        try {
            const id = Number(req.params.id);
            const params = req.query || {};
            params.user = req?.user;
            const result = await this.fieldVisitService.getByCustomerId(id, params);
            return new SuccessResponse(res, HttpStatusCode.OK, result, 'Field Visits retrieved successfully');
        } catch (error: any) {
            console.error("Error in getting field visits by customer id", error);
            log.error("Error in getting field visits by customer id", error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public assignCoworker = async (req: Request, res: Response) => {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const dto = plainToClass(UpdateCoWorkerDto, { ...data, id: id });
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const fieldVisit = await this.fieldVisitService.assignCoworker(id, dto);
            if (!fieldVisit) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Field Visit not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, fieldVisit, "Coworker assigned successfully");
        } catch (error: any) {
            console.error("Error in assigning coworker to field visit", error);
            log.error("Error in assigning coworker to field visit", error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}