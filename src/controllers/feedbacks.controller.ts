import { Request, Response } from "express";
import { FeedbackService } from "../services/feedback.service";
import { HttpStatusCode } from "../utils/http.status.code";
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { CreateFeedbackDto } from "../dto/feedback/create.feedback.dto";
import { UpdateFeedbackDto } from "../dto/feedback/update.feedback.dto";

export class FeedbacksController {
    protected feedbackService: FeedbackService

    constructor() {
        this.feedbackService = new FeedbackService();
    }

    public get = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const feedback = await this.feedbackService.get(parseInt(req.params.id));
            if (!feedback) {
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST));
            }
                return new SuccessResponse(res, HttpStatusCode.OK, feedback, 'Feedback retrieved successfully.');
        } catch (error: any) {
            return new ErrorResponse(res, error.status || HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public getAll = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const {search='', limit, offset, sortBy, sortOrder, page, filters } = req.query || {};
            const feedbacks = await this.feedbackService.getAll(search as string,  parseInt(limit as string), parseInt  (offset as string), sortBy as string, sortOrder as string, parseInt(page as string), filters as any);
            if (feedbacks) {
                return new SuccessResponse(res, HttpStatusCode.OK, feedbacks, 'Feedbacks retrieved successfully.');
            } else {
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST));
            }
        } catch (error: any) {
            return new ErrorResponse(res, error.status || HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public create = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> => {
        try {
            const data = req.body.data || {};
            const createDto = plainToClass(CreateFeedbackDto, data);
            const errors = await validate(createDto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const feedback = await this.feedbackService.create(createDto);
            if (feedback) {
                return new SuccessResponse(res, HttpStatusCode.CREATED, feedback, 'Feedback created successfully.');
            } else {
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST));
            }
        } catch (error: any) {
            return new ErrorResponse(res, error.status || HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public update = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> => {
        try {
            const data = req.body.data || {};
            const id = parseInt(req.params.id);
            const updateDto = plainToClass(UpdateFeedbackDto, {...data, id: id});
            const errors = await validate(updateDto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const feedback = await this.feedbackService.update(id, updateDto);
            if (feedback) {
                return new SuccessResponse(res, HttpStatusCode.OK, feedback, 'Feedback updated successfully.');
            } else {
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST));
            }
        } catch (error: any) {
            return new ErrorResponse(res, error.status || HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public delete = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const feedback = await this.feedbackService.delete(parseInt(req.params.id));
            if (feedback) {
                return new SuccessResponse(res, HttpStatusCode.OK, feedback, 'Feedback deleted successfully.');
            } else {
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST));
            }
        } catch (error: any) {
            return new ErrorResponse(res, error.status || HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

}