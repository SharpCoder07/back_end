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
import { LeadImportDto } from "../dto/lead/lead.import.dto";
import { ChangeLeadStatusDto} from "../dto/lead/change.lead.status.dto";
import { LeadAllowedFields } from "../utils/enum.data";
import { LeadExportDto } from "../dto/lead/lead.export.dto";

export class LeadsController {
    protected leadService: LeadService
    constructor() {
        this.leadService = new LeadService();
     }

    public async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const { search = '', limit, offset, sortBy, sortOrder, filters } = req.query || {};
            const result = await this.leadService.findAll(search as string, parseInt(limit as string,), parseInt(offset as string), sortBy as string, sortOrder as string, filters as any, req.user);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, 'Leads not found', "");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Leads retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, 'Something went wrong', error.message);
        }
    }

    public async show(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = parseInt(req.params.id);
            const result = await this.leadService.show(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND,[], "Lead not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Lead retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, 'Something went wrong', error.message);
        }
    }

    public async create(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const data = plainToClass(CreateLeadDto, (req.body.data || {}));
            const errors = await validate(data);

            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.leadService.create(data);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, 'Lead not created', "");
            }
            return new SuccessResponse(res, HttpStatusCode.CREATED, result, "Lead created successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, 'Something went wrong', error.message);
        }
    }

    public async update(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const leadDto = plainToClass(UpdateLeadDto, { ...data, id: id });
            const errors = await validate(leadDto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.leadService.update(id, data);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, 'Lead not found', "");
            }
            

            return new SuccessResponse(res, HttpStatusCode.OK, result, "Lead updated successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, 'Something went wrong', error.message);
        }
    }

    public async delete(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = parseInt(req.params.id);
            const result = await this.leadService.delete(id, req.body.data || {});
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Lead not found");
            }
           
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Lead deleted successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, 'Something went wrong', error.message);
        }
    }
    public async uploadFile(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse | any> {
        try {
            const file = req.file as Express.Multer.File || {};
            const dto = new LeadImportDto();
            dto.file = req.file as Express.Multer.File;

            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const response = await this.leadService.uploadFile(file, req?.body?.data);
            if (!response) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "File not uploaded");
            }

            return new SuccessResponse(res, HttpStatusCode.CREATED, response, "File uploaded successfully");
        } catch (error: Error | any) {
            console.error('Error during file upload:', error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async assignLeadToUser(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const leadId = parseInt(req.params.id);
            const userId = req.body?.data?.assigned_to;
            if (!userId) {
                return new ErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, [], "The assigned_to field is required");
            }
            const result = await this.leadService.assignLeadToUser(leadId, req.body.data);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Lead not assigned");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, [], "Lead assigned successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async changeStatus(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const id = parseInt(req.params.id);
            const data = req.body.data || {};
            const leadDto = plainToClass(ChangeLeadStatusDto, { ...data, id: id });
            const errors = await validate(leadDto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.leadService.changeStatus(id, req.body.data);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Lead not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, [], "Lead status changed successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public getList = async(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const result = await this.leadService.getList();
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Leads retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public getListByField = async(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const { search = '', field } = req.query || {};
            if (!LeadAllowedFields.includes(field as string)) {
                throw new Error("Invalid field name");
            }
            const result = await this.leadService.getListByField(search as string, field as string);
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Leads retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public export = async(req: Request, res: Response): Promise<ErrorResponse | ValidationErrorResponse | any> => {
        try {
           const data = req.body.data || {};
           const dto = plainToClass(LeadExportDto, data);
           const errors = await validate(dto);
           if (errors.length > 0) {
               return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
           }
             await this.leadService.export(dto, res);
        } catch (error: Error | any) {
            if (!res.headersSent) {
                return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
            }
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}