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
import { LeadAssignDto } from "../dto/lead/lead.assign.dto";
import { LeadFieldVisitDto } from "../dto/lead/lead.fieldvisit.dto";

export class LeadsController {
    protected leadService: LeadService
    constructor() {
        this.leadService = new LeadService();
    }
    
    /**
     * Get all leads.
     * @param req - The request object containing query parameters.
     * @param res - The response object to send the result.
     * @returns A success response if leads are found, or an error response if no leads are found.
     */
    public async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const attributes = req.query || {};
            attributes.user = req?.user;
            const result = await this.leadService.findAll(attributes);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, 'Leads not found', "");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Leads retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, 'Something went wrong', error.message);
        }
    }

    /**
     * Show a lead by ID.
     * @param req - The request object containing the lead ID.
     * @param res - The response object to send the result.
     * @returns A success response if the lead is found, or an error response if the lead is not found.
     */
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

    /**
     * Create a new lead.
     * @param req - The request object containing the lead data.
     * @param res - The response object to send the result.
     * @returns A success response if the lead is created, or an error response if validation fails or the lead is not created.
     */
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
    
    /**
     * Update a lead by ID.
     * @param req - The request object containing the lead ID and updated data.
     * @param res - The response object to send the result.
     * @returns A success response if the lead is updated, or an error response if validation fails or the lead is not found.
     */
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

    /**
     * Delete a lead by ID.
     * @param req - The request object containing the lead ID.
     * @param res - The response object to send the result.
     * @returns A success response if the lead is deleted, or an error response if the lead is not found.
     */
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

    /**
     * Upload a file for lead import.
     * @param req - The request object containing the file.
     * @param res - The response object to send the result.
     * @returns A success response if the file is uploaded, or an error response if validation fails or the file is not found.
     */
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

    /**
     * Assign a lead to a user.
     * @param req - The request object containing the lead ID and user ID.
     * @param res - The response object to send the result.
     * @returns A success response if the lead is assigned, or an error response if validation fails or the lead is not found.
     */
    public async assignLeadToUser(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const leadId = parseInt(req.params.id);
            const data = req.body?.data || {};
            const dto = plainToClass(LeadAssignDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }

            const result = await this.leadService.assignLeadToUser(leadId, dto);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Lead not assigned");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Lead assigned successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    /**
     * Assign a lead to a user for field visit.
     * @param req - The request object containing the lead ID and user ID.
     * @param res - The response object to send the result.
     * @returns A success response if the lead is assigned, or an error response if validation fails or the lead is not found.
     */
    public async leadFvAssignTouser(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const leadId = parseInt(req.params.id);
            const data = req.body?.data || {};
            const dto = plainToClass(LeadFieldVisitDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.leadService.leadFvAssignTouser(leadId, dto);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Field visit assigned failed");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Lead field visit assigned successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    /**
     * Change the status of a lead.
     * @param req - The request object containing the lead ID and new status.
     * @param res - The response object to send the result.     
     * @returns A success response if the status is changed, or an error response if the lead is not found or validation fails.
     */
    public async changeStatus(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const id = parseInt(req.params.id);
            const data = req.body.data || {};
            const leadDto = plainToClass(ChangeLeadStatusDto, data);
            const errors = await validate(leadDto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.leadService.changeStatus(id, leadDto);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Lead not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Lead status changed successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    /**
     * Get a list of leads.
     * @param req - The request object.
     * @param res - The response object to send the result.
     * @returns A success response with the list of leads, or an error response if an error occurs.
     */
    public getList = async(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const result = await this.leadService.getList();
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Leads retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    /**
     * Get a list of leads filtered by a specific field.
     * @param req - The request object containing the search query and field.
     * @param res - The response object to send the result.
     * @returns A success response with the filtered list of leads, or an error response if an error occurs.
     */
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

    /**
     * Export leads based on the provided criteria.
     * @param req - The request object containing the export criteria.
     * @param res - The response object to send the exported data.
     * @returns A success response if the export is successful, or an error response if validation fails or an error occurs.
     */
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

    public getCompanies = async(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const params = req.query || {};
            const result = await this.leadService.getCompanies(params);
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Companies retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}