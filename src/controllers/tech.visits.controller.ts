import { Request, Response } from "express";
import { CreateTechVisitDto } from "../dto/tech-visit/create.tech.visit.dto";
import { UpdateTechVisitDto } from "../dto/tech-visit/update.tech.visit.dto";
import { validate } from "class-validator";
import { TechVisitService } from "../services/tech.visit.service";
import { plainToClass } from "class-transformer";
import { HttpStatusCode } from "../utils/http.status.code";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { ApprovalDto } from "../dto/tech-visit/approval.dto";

export class TechVisitsController {
    private techVisitService: TechVisitService
    constructor() {
        this.techVisitService = new TechVisitService()
    }

    public getAll = async (req: Request, res: Response) => {
        try {
            const attributes = req.query || {};
            const techVisits = await this.techVisitService.getAll(attributes);
            if (!techVisits) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Tech Visits not found');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, techVisits, 'Tech Visits retrieved successfully');
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], 'Something went wrong' + error.message);
        }
    }

    public get = async (req: Request, res: Response) => {
        try {
            const id = Number(req.params.id);
            const techVisit = await this.techVisitService.get(id);
            if (!techVisit) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Tech Visit not found');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, techVisit, 'Tech Visit retrieved successfully');
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], 'Something went wrong' + error.message);
        }
    }

    public create = async (req: Request, res: Response) => {
        try {
            const data = req.body.data || {};
            const createTechVisitDto = plainToClass(CreateTechVisitDto, data);
            const errors = await validate(createTechVisitDto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const techVisit = await this.techVisitService.create(createTechVisitDto);
            if (!techVisit) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Tech Visit not created');
            }
            return new SuccessResponse(res, HttpStatusCode.CREATED, techVisit, 'Tech Visit created successfully');
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], 'Something went wrong' + error.message);
        }
    }

    public update = async (req: Request, res: Response) => {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const updateTechVisitDto = plainToClass(UpdateTechVisitDto, data);
            const errors = await validate(updateTechVisitDto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const techVisit = await this.techVisitService.update(id, updateTechVisitDto);
            if (!techVisit) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Tech Visit not updated');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, techVisit, 'Tech Visit updated successfully');
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], 'Something went wrong' + error.message);
        }
    }

    public delete = async (req: Request, res: Response) => {
        try {
            const id = Number(req.params.id);
            const techVisit = await this.techVisitService.delete(id);
            if (!techVisit) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Tech Visit not deleted');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, techVisit, 'Tech Visit deleted successfully');
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], 'Something went wrong' + error.message);
        }
    }

    public getByCustomerId = async (req: Request, res: Response) => {
        try {
            const id = Number(req.params.id);
            const params = req.query || {};
            const techVisits = await this.techVisitService.getByCustomerId(id, params);
            if (!techVisits) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Tech Visits not found');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, techVisits, 'Tech Visits retrieved successfully');
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], 'Something went wrong. ' + error.message);
        }
    }

    public approval = async (req: Request, res: Response) => {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const updateDto = plainToClass(ApprovalDto, data);
            const errors = await validate(updateDto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const techVisit = await this.techVisitService.approval(id, updateDto);
            if (!techVisit) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Tech Visit not updated');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, techVisit, 'Tech Visit updated successfully');
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], 'Something went wrong' + error.message);
        }
    }
}