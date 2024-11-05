import { PlansService } from "../services/plans.service";
import { Request, Response } from "express";
import { HttpStatusCode } from "../utils/http.status.code";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { CreatePlansDto } from "../dto/plans/plans.create.dto";
import { UpdatePlansDto } from "../dto/plans/plans.update.dto";
import { validate } from "class-validator";
import { plainToClass } from "class-transformer";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import CheckList from "../models/checklist";

export class PlansController {
    private plansService: PlansService;
    constructor() {
        this.plansService = new PlansService();
    }
    public async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const { search = '', limit = '10', offset = '0', sortBy = 'id', sortOrder = 'ASC' } = req.query || {};
            const plans = await this.plansService.index(search as string, Number(limit), Number(offset), sortBy as string, sortOrder as string);
            if (!plans) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Plans not found');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, plans, 'Plans retrieved successfully');
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], 'Something went wrong');
        }
    }

    public async create(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const data = req.body.data || {};
            const dto = plainToClass(CreatePlansDto, data);
            const checklistIds = data.checklists ? data.checklists.map((checklist: { id: number }) => checklist.id) : [];
            const invalidChecklistIds = await this.validateChecklistIds(checklistIds);
            if (invalidChecklistIds.length > 0) {
                return new ErrorResponse( res, HttpStatusCode.UNPROCESSABLE_ENTITY, [], `Invalid checklist ID(s): ${invalidChecklistIds.join(', ')}`);
            }
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const plans = await this.plansService.create(dto);
            return new SuccessResponse(res, HttpStatusCode.CREATED, plans, 'Plans created successfully');
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], 'Something went wrong');
        }
    }

    public async update(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const dto = plainToClass(UpdatePlansDto, { ...data, id: id });
            const checklistIds = data.checklists ? data.checklists.map((checklist: { id: number }) => checklist.id) : [];
            const invalidChecklistIds = await this.validateChecklistIds(checklistIds);
            if (invalidChecklistIds.length > 0) {
                return new ErrorResponse( res, HttpStatusCode.UNPROCESSABLE_ENTITY, [], `Invalid checklist ID(s): ${invalidChecklistIds.join(', ')}`);
            }
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const plans = await this.plansService.update(id, dto);
            if (!plans) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Plans not found');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, plans, 'Plans updated successfully');
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], 'Something went wrong');
        }
    }

    public async show(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const plans = await this.plansService.show(id);
            if (!plans) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Plan not found');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, plans, 'Plan with checklists retrieved successfully');
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], 'Something went wrong');
        }
    }

    public async destroy(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const plans = await this.plansService.destroy(id);
            if (!plans) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Plan not found');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, plans, 'Plan deleted successfully');
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], 'Something went wrong');
        }
    }
    private async validateChecklistIds(checklistIds: number[]): Promise<number[]> {
        if (checklistIds.length === 0) return [];

        const checklists = await CheckList.findAll({
            where: { id: checklistIds },
            attributes: ['id'],
        });

        const validChecklistIds = new Set(checklists.map(checklist => checklist.id));

        const invalidIds = checklistIds.filter(id => !validChecklistIds.has(id));

        return invalidIds;
    }
}
