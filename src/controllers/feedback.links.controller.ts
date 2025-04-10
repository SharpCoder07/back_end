import { Request, Response } from "express";
import { FeedbackLinkService } from "../services/feedback.link.service";
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { HttpStatusCode } from "../utils/http.status.code";
import { CreateFeedbackLinkDto } from "../dto/feedback-links/create.feedback.links.dto";
import { CheckValidLinkDto } from "../dto/feedback-links/check.valid.feedback.link.dto";
import { CheckActiveLinkDto } from "../dto/feedback-links/check.active.url.dto";

export class FeedbackLinksController{
    protected feedbackLinkService: FeedbackLinkService;
    constructor(){
        this.feedbackLinkService = new FeedbackLinkService();
    }
    public index = async(req:Request, res:Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const {search, limit, offset, sortBy, sortOrder, page, filters } = req.query || {};

            const feedbackLinks = await this.feedbackLinkService.index(search as string, parseInt(limit as string), parseInt  (offset as string), sortBy as string, sortOrder as string, parseInt(page as string), filters as any);
            if (!feedbackLinks) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Feedback links not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, feedbackLinks, "Feedback links retrieved successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public show = async(req:Request, res:Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const feedbackLink = await this.feedbackLinkService.show(parseInt(req.params.id));
            if (!feedbackLink) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Feedback link not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, feedbackLink, "Feedback link retrieved successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public create = async(req:Request, res:Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse | any> => {
        try {
            const errors = await validate(plainToClass(CreateFeedbackLinkDto, req.body.data || {}));
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const feedbackLink = await this.feedbackLinkService.create(req.body.data || {});
            if (feedbackLink) {
                return new SuccessResponse(res, HttpStatusCode.CREATED, feedbackLink, "Feedback link created successfully");
            }
            else {
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], "Feedback link not created");
            }
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public update = async(req:Request, res:Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse | any> => {
        try {
            const errors = await validate(plainToClass(CreateFeedbackLinkDto, req.body.data || {}));
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const feedbackLink = await this.feedbackLinkService.update(parseInt(req.params.id), req.body.data || {});
            if (feedbackLink) {
                return new SuccessResponse(res, HttpStatusCode.OK, feedbackLink, "Feedback link updated successfully");
            }
            else {
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], "Feedback link not updated");
            }
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public destroy = async(req:Request, res:Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const feedbackLink = await this.feedbackLinkService.destroy(parseInt(req.params.id), req.body.data || {});
            if (feedbackLink) {
                return new SuccessResponse(res, HttpStatusCode.OK, feedbackLink, "Feedback link deleted successfully");
            }
            else {
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], "Feedback link not deleted");
            }
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public checkValidUrl = async(req:Request, res:Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const data = req.body.data || {};
            const dto = plainToClass(CheckValidLinkDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const feedbackLink = await this.feedbackLinkService.checkValidUrl(req.body.data || {});
            if (feedbackLink) {
                return new SuccessResponse(res, HttpStatusCode.OK, feedbackLink, "Feedback link retrieved successfully");
            }
            else {
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], "Feedback link already submitted");
            }
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public checkAcitveUrl = async(req:Request, res:Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const data = req.body.data || {};
            const dto = plainToClass(CheckActiveLinkDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const feedbackLink = await this.feedbackLinkService.checkAcitveUrl(dto);
            if (feedbackLink) {
                return new SuccessResponse(res, HttpStatusCode.OK, feedbackLink, "Feedback active link retrieved successfully.");
            }
            else {
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], "Feedback link is not active.");
            }
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}