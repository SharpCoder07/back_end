import { PlansService } from "../services/plans.service";
import { Request, Response } from "express";
import { HttpStatusCode } from "../utils/http.status.code";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { CreatePlansDto } from "../dto/plan/plans.create.dto";
import { UpdatePlansDto } from "../dto/plan/plans.update.dto";
import { validate } from "class-validator";
import { plainToClass } from "class-transformer";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { PlanAllowedFields } from "../utils/enum.data";

export class PlansController {
    private plansService: PlansService;
    constructor() {
        this.plansService = new PlansService();
    }
    public async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const { search, limit, offset, sortBy, sortOrder, filters } = req.query || {};
            const plans = await this.plansService.index(search as string, Number(limit), Number(offset), sortBy as string, sortOrder as string, filters as any);
            if (!plans) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Plans not found');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, plans, 'Plans retrieved successfully');
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], 'Something went wrong' + error.message);
        }
    }

    public async create(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const data = req.body.data || {};
            const dto = plainToClass(CreatePlansDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const plans = await this.plansService.create(dto);
            return new SuccessResponse(res, HttpStatusCode.CREATED, plans, 'Plan created successfully');
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], 'Something went wrong' + error.message);
        }
    }

    public async update(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const dto = plainToClass(UpdatePlansDto, { ...data, id: id });
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const plans = await this.plansService.update(id, dto);
            if (!plans) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Plan not found');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, plans, 'Plan updated successfully');
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], 'Something went wrong');
        }
    }

    public async show(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = req.params.id;
            if (!id || typeof id === 'undefined') {
                return new ErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, [], 'Unknown plan');
            }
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
            const plans = await this.plansService.destroy(id, req.body.data);
            if (!plans) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Plan not found');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, plans, 'Plan deleted successfully');
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], 'Something went wrong');
        }
    }

    // public async getSubscriptionPlans(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
    //     try {
    //         const id = Number(req.params.id);
    //         const plans = await this.plansService.getSubscriptionPlans(id);
    //         if (!plans) {
    //             return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Subscription plans not found');
    //         }
    //         return new SuccessResponse(res, HttpStatusCode.OK, plans, 'Subscription plans retrieved successfully');
    //     } catch (error: Error | any) {
    //         return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], 'Something went wrong');
    //     }
    // }

    public getListByField = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const { search = '', field } = req.query;
            if (!PlanAllowedFields.includes(field as string)) {
                throw new Error("Invalid field name");
            }
            const plans = await this.plansService.getListByField(search as string, field as string);
            return new SuccessResponse(res, HttpStatusCode.OK, plans, 'Plans retrieved successfully');
        }
        catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], 'Something went wrong' + error.message);
        }
    }
}
