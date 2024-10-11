import { LeadService } from "../services/lead.service";
import { Request, Response } from "express";
import { HttpStatusCode } from '../utils/http.status.code';
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";
import { CreateLeadDto } from "../dto/lead/lead.create.dto";
import { UpdateLeadDto } from "../dto/lead/lead.update.dto";
import { ValidationErrorResponse } from '../responses/validation.error.response';
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";

export class LeadsController {

    constructor(protected leadService: LeadService) {}

    public async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const { search = '', limit = '10', offset = '0', sortBy = 'id', sortOrder = 'ASC', filters } = req.query || {};

            const result = await this.leadService.getLeadTable( search as string, limit ? parseInt(limit as string, ) : 10, offset ? parseInt(offset as string) : 0, sortBy as string, sortOrder as string, filters as any);
            if (!result) {
               return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, 'Leads not found', "");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Leads retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, 'Something went wrong', error.message);
        }
    }

    public async show(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id);
            const result = await this.leadService.show(id);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, message: 'Lead not found', data: { } });
            }
            res.status(HttpStatusCode.OK).json({ status: true, message: 'Leads retrieved successfully', data: result });
        } catch (error: Error | any) {
            res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message: 'Something went wrong', error: error.message, data: { } });
        }
    }

    public async create(req: Request, res: Response) {
        try {
            const data = plainToClass(CreateLeadDto, (req.body.data || {}));
            const errors = await validate(data);

            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.leadService.create(data);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false,  message: 'Lead not created', data: { } });
            }
            res.status(HttpStatusCode.CREATED).json({ status: true, message: 'Lead created successfully', data: {} });
        } catch (error: Error | any) {
            res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false,  message: 'Something went wrong', error: error.message, data: { } });
        }
    }

    public async update(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id);
            const data: UpdateLeadDto = req.body.data || {};
            const errors = await validate(data);
            if (errors.length > 0) {
               return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.leadService.update(id, data);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, message: 'Lead not found', data: { } });
            }
            res.status(HttpStatusCode.OK).json({ status: true, message: 'Lead updated successfully', data: result });
        } catch (error: Error | any) {
            res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false,  message: 'Something went wrong', error: error.message, data: { } });
        }
    }

    public async delete(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id);
            const result = await this.leadService.delete(id);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, message: 'Lead not found' , data: { } });
            }
            res.status(HttpStatusCode.OK).json({ status: true, message: 'Lead deleted successfully', data: { } });
        } catch (error: Error | any) {
            res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message: 'Something went wrong', error: error.message , data: { } });
        }
    }
    public async uploadFile(req: Request, res: Response) {
        try {
            if (!req.file) {
                return res.status(HttpStatusCode.UNPROCESSABLE_ENTITY).json({ status: false, message: 'The file field is required' });
            }
            const response = await this.leadService.uploadFile(req.file.path);
            res.status(HttpStatusCode.CREATED).send({ status: true, message: "File uploaded successfully", data: response });
        } catch (error: Error | any) {
            res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).send({ status: false, message: "Something went wrong", error: error.message, data: {} });
        }
    }
}