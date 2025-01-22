import { Request, Response } from "express";
import { ErrorResponse } from "../responses/error.response";
import { SuccessResponse } from "../responses/success.response";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { HttpStatusCode } from "../utils/http.status.code";
import { ReplyService } from "../services/reply.service";
import { CreateReplyDto } from "../dto/reply/create.reply.dto";
import { UpdateReplyDto } from "../dto/reply/update.reply.dto";
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";

export class RepliesController {
    protected replyService: ReplyService
    constructor() {
        this.replyService = new ReplyService();
    }
    public async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const { search = '', limit = '50', offset = '0', sortBy = 'createdAt', sortOrder = 'ASC', type } = req.query || {};
            const replies = await this.replyService.index(search as string, limit ? parseInt(limit as string) : 10, offset ? parseInt(offset as string) : 0, sortBy as string, sortOrder as string, type as string);
            if (!replies) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Reply not found');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, replies, 'Reply retrieved successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async show(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = parseInt(req.params.id);
            const reply = await this.replyService.show(id);
            if (!reply) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Reply not found');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, reply, 'Reply retrieved successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async create(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const data = req.body.data || {};
            const replyDto = plainToClass(CreateReplyDto, data);
            const errors = await validate(replyDto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const reply = await this.replyService.create(replyDto);
            if (!reply) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Reply not created');
            }
            return new SuccessResponse(res, HttpStatusCode.CREATED, reply, 'Reply created successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async update(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const id = parseInt(req.params.id);
            const data = req.body.data || {};
            const replyDto = plainToClass(UpdateReplyDto, { ...data, id });
            const errors = await validate(replyDto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const reply = await this.replyService.update(id, replyDto);
            if (!reply) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Reply not updated');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, reply, 'Reply updated successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async destroy(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = parseInt(req.params.id);
            const reply = await this.replyService.delete(id, req.body.data);
            if (!reply) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Reply not deleted');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, reply, 'Reply deleted successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async getByTicketId(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = parseInt(req.params.id);
            const type = req.query.type;
            const replies = await this.replyService.getByTicketId(id, type as string);
            if (!replies) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Replies not found');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, replies, 'Replies retrieved successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}