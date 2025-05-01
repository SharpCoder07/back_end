import { Request, Response } from "express";
import { GroupService } from "../services/groups.service";
import { CreateGroupDto } from "../dto/group/groups.create.dto";
import { UpdateGroupDto } from "../dto/group/groups.update.dto";
import { HttpStatusCode } from "../utils/http.status.code";
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { GroupAllowedFields } from "../utils/enum.data";

export class GroupsController {
    private groupService: GroupService;

    constructor() {
        this.groupService = new GroupService();
    }
    public async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const { search = '', limit, offset, sortBy, sortOrder, checklists, filters } = req.query || {};
            const result = await this.groupService.index(search as string, parseInt(limit as string), parseInt(offset as string), sortBy as string, sortOrder as string, !!checklists, filters as any);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], 'Failed to get groups');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, 'Groups retrieved successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async create(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const data = req.body.data || {};
            const dto = plainToClass(CreateGroupDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.groupService.create(dto);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], 'Failed to create group');
            }
            return new SuccessResponse(res, HttpStatusCode.CREATED, result, 'Group created successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async update(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const data = req.body.data || {};
            const dto = plainToClass(UpdateGroupDto, { ...data, id: Number(req.params.id) });
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.groupService.update(dto.id, dto);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], 'Failed to update group');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, 'Group updated successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async destroy(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const result = await this.groupService.destroy(id, req.body.data);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Group not found');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, 'Group deleted successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async show(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const result = await this.groupService.show(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Group not found');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, 'Group retrieved successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async groupList(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const result = await this.groupService.groupList();
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], 'No groups');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, 'Groups retrieved successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public getListByField = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const { search = '', field } = req.query;
            if (!GroupAllowedFields.includes(field as string)) {
                throw new Error("Invalid field name");
            }
            const result = await this.groupService.getListByField(search as string, field as string);
            return new SuccessResponse(res, HttpStatusCode.OK, result, 'Groups retrieved successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}