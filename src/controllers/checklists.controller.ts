import { CheckListService } from '../services/checklists.service';
import { Request, Response } from 'express';
import { HttpStatusCode } from '../utils/http.status.code';
import { plainToClass } from 'class-transformer';
import { validate } from 'class-validator';
import { ValidationErrorResponse } from '../responses/validation.error.response';
import { SuccessResponse } from '../responses/success.response';
import { ErrorResponse } from '../responses/error.response';
import { CheckListCreateDto } from '../dto/checklist/checklists.create.dto';
import { CheckListsUpdateDto } from '../dto/checklist/checklists.update.dto';
import { LIMIT } from '../utils/enum.data';


export class CheckListController {

    private checklistService: CheckListService;
    constructor() {
        this.checklistService = new CheckListService();
    }
    public async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const { search, limit, offset, sortBy, sortOrder, filters } = req.query || {};
            const result = await this.checklistService.index(search as string, limit ? parseInt(limit as string) : LIMIT, offset ? parseInt(offset as string) : 0, sortBy as string, sortOrder as string, filters as any);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No checklists found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Checklists retrieved successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], 'Something went wrong');
        }
    }
    public async show(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const result = await this.checklistService.show(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No checklist found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Checklist retrieved successfully");
        } catch (error: any) {
            console.log(error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], 'Something went wrong');
        }
    }
    public async create(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const data = req.body.data || {};
            const dto = plainToClass(CheckListCreateDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.checklistService.create(dto);
            return new SuccessResponse(res, HttpStatusCode.CREATED, result, "Checklist created successfully");
        } catch (error:any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], 'Something went wrong' + error.message);
        }
    }
    public async update(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const dto = plainToClass(CheckListsUpdateDto, {...data, id: id});
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.checklistService.update(id, dto);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No checklist found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Checklist updated successfully");
        } catch (error:any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], 'Something went wrong');
        }
    }
    public async delete(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const result = await this.checklistService.delete(id, req.body.data);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No checklist found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Checklist deleted successfully");
        } catch (error:any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], 'Something went wrong');
        }
    }

    public getListByField = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const { field, search = '' } = req.query;
            const result = await this.checklistService.getListByField(search as string, field as string);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No checklist found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Checklist retrieved successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], 'Something went wrong');
        }
    }
}