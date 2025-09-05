import { TagService } from "../services/tag.service";
import { Request, Response } from "express";
import { validate } from "class-validator";
import { plainToClass } from "class-transformer";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { HttpStatusCode } from "../utils/http.status.code";
import { CreateTagsDto } from "../dto/tags/create.tags.dto";
import { UpdateTagsDto } from "../dto/tags/update.tags.dto";

export class TagsController {
    private tagsService: TagService;

    constructor() {
        this.tagsService = new TagService();
    }

    public getAll = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const { attributes } = req.query || {};
            const tags = await this.tagsService.getAll(attributes as any);
            return new SuccessResponse(res, HttpStatusCode.OK, tags, 'Tags retrieved successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error?.message);
        }
    }

    public get = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const id = parseInt(req.params.id, 10);
            const tag = await this.tagsService.get(id);
            return new SuccessResponse(res, HttpStatusCode.OK, tag, 'Tag retrieved successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error?.message);
        }
    }

    public list = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const { search } = req.query || {};
            const tags = await this.tagsService.list(search as string);
            return new SuccessResponse(res, HttpStatusCode.OK, tags, 'Tags retrieved successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error?.message);
        }
    }

    public create = async (req: Request, res: Response): Promise<SuccessResponse | ValidationErrorResponse | ErrorResponse | any> => {
        try {
            const data = req.body.data || {};
            const dto = plainToClass(CreateTagsDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const tag = await this.tagsService.create(dto);
            return new SuccessResponse(res, HttpStatusCode.CREATED, tag, 'Tag created successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error?.message);
        }
    }

    public update = async (req: Request, res: Response): Promise<SuccessResponse | ValidationErrorResponse | ErrorResponse | any> => {
        try {
            const id = parseInt(req.params.id, 10);
            const data = req.body.data || {};
            const dto = plainToClass(UpdateTagsDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const tag = await this.tagsService.update(id, dto);
            if (!tag) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Tag not found');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, tag, 'Tag updated successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error?.message);
        }
    }

    public delete = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const id = parseInt(req.params.id, 10);
            const result = await this.tagsService.delete(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Tag not found');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, [], 'Tag deleted successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error?.message);
        }
    }
}
