import { Request, Response } from "express";
import { EntityTagService } from "../services/entity.tag.service";
import { validate } from "class-validator";
import { plainToClass } from "class-transformer";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { HttpStatusCode } from "../utils/http.status.code";
import { CreateEntityTagsDto } from "../dto/entity-tags/create.entity.tags.dto";
import { UpdateEntityTagsDto } from "../dto/entity-tags/update.entity.tags.dto";
import { ListEntityTagsDto } from "../dto/entity-tags/list.entity.tags.dto";

export class EntityTagsController{
    private entityTagService: EntityTagService;

    constructor(){
        this.entityTagService = new EntityTagService();
    }

    public getAll = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const { attributes } = req.query || {};
            const result = await this.entityTagService.getAll(attributes as any);
            return new SuccessResponse(res, HttpStatusCode.OK, result, 'Entity tags retrieved successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error?.message);
        }
    }

    public get = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const id = parseInt(req.params.id);
            const result = await this.entityTagService.get(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Entity tag not found');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, 'Entity tag retrieved successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error?.message);
        }
    }

    public create = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse | any> => {
        try {
            const data = req?.body?.data || {};
            const dto = plainToClass(CreateEntityTagsDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.entityTagService.create(dto);
            return new SuccessResponse(res, HttpStatusCode.CREATED, result, 'Entity tag created successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error?.message);
        }
    }

    public update = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse | any> => {
        try {
            const id = parseInt(req.params.id);
            const data = req?.body?.data || {};
            const dto = plainToClass(UpdateEntityTagsDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.entityTagService.update(id, dto);
            return new SuccessResponse(res, HttpStatusCode.OK, result, 'Entity tag updated successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error?.message);
        }
    }

    public delete = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const id = parseInt(req.params.id);
            await this.entityTagService.delete(id, req?.body?.data || {});
            return new SuccessResponse(res, HttpStatusCode.OK, [], 'Entity tag deleted successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error?.message);
        }
    }

    public list  = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const data =  {};
            const { entity_id, entity_type } = req.query || {};
            const dto = plainToClass(ListEntityTagsDto, {...data, entity_id, entity_type });
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.entityTagService.list(dto);
            return new SuccessResponse(res, HttpStatusCode.OK, result, 'Entity tags listed successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error?.message);
        }
    }
    
}