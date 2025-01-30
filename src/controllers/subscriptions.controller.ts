import { SubscriptionService } from '../services/subscription.service';
import { Request, Response } from 'express';
import { HttpStatusCode } from '../utils/http.status.code';
import { plainToClass } from 'class-transformer';
import { validate } from 'class-validator';
import { ValidationErrorResponse } from '../responses/validation.error.response';
import { SuccessResponse } from '../responses/success.response';
import { ErrorResponse } from '../responses/error.response';
import { CreateSubscriptionDto } from '../dto/subscription/create.subscription.dto';
import { UpdateSubscriptionDto } from '../dto/subscription/update.subscription.dto';

export class SubscriptionController {
    protected subscriptionService: SubscriptionService

    constructor() {
        this.subscriptionService = new SubscriptionService()
    }

    public index = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const { search = '', limit = '10', offset = '0', sortBy = 'id', sortOrder = 'ASC', filters } = req.query || {};
            const result = await this.subscriptionService.index(search as string, limit ? parseInt(limit as string,) : 10, offset ? parseInt(offset as string) : 0, sortBy as string, sortOrder as string, filters as any);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No subscriptions found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Subscriptions retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], "Something went wrong");
        }
    }

    public create = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> => {
        try {
            const data = req.body.data || {};
            const createSubscriptionDto = plainToClass(CreateSubscriptionDto, data);
            const errors = await validate(createSubscriptionDto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.subscriptionService.create(createSubscriptionDto);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Subscription not created");
            }
            return new SuccessResponse(res, HttpStatusCode.CREATED, result, "Subscription created successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], "Something went wrong");
        }
    }
    public update = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> => {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const updateSubscriptionDto = plainToClass(UpdateSubscriptionDto, { ...data, id: id });
            const errors = await validate(updateSubscriptionDto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.subscriptionService.update(id, data);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Subscription not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Subscription updated successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], "Something went wrong");
        }
    }
    public show = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const id = Number(req.params.id);
            const result = await this.subscriptionService.show(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Subscription not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Subscription retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], "Something went wrong");
        }
    }

    public destroy = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const id = Number(req.params.id);
            const result = await this.subscriptionService.delete(id, req.body.data || {});
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Subscription not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Subscription deleted successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], "Something went wrong");
        }
    }
    public subscriptionByCustomer = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const id = Number(req.params.id);
            const result = await this.subscriptionService.subscriptionByCustomer(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Subscription not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Subscription retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], "Something went wrong");
        }
    }
}