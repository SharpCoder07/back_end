import { LeadService } from "../services/lead.service";
import { Request, Response } from "express";
import { HttpStatusCode } from '../shared/httpStatusCode';
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";
import { CreateLeadDto } from "../dtos/lead/lead.create.dto";
import { UpdateLeadDto } from "../dtos/lead/lead.update.dto";
import { formatValidationErrors } from '../shared/errorFormatter';
export class LeadController {


    constructor(protected leadService: LeadService) {}

    public async index(req: Request, res: Response) {
        try {
            const result = await this.leadService.index();
            res.status(HttpStatusCode.OK).json({ status: true, message: 'Leads retrieved successfully', data: { lead: result } });
        } catch (error: Error | any) {
            res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message: 'Something went wrong', error: error.message, data: { } });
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
                return res.status(HttpStatusCode.UNPROCESSABLE_ENTITY).send({
                    status: false,
                    errors: errors.map(err => ({
                        field: err.property,
                        error: err.constraints
                    })), 
                    data: {}
                });
            }
            const result = await this.leadService.create(data);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false,  message: 'Lead not created', data: { } });
            }
            res.status(HttpStatusCode.CREATED).json({ status: true, message: 'Lead created successfully', data: result });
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
                const formattedValidationErrors = formatValidationErrors(errors);
                return res.status(HttpStatusCode.UNPROCESSABLE_ENTITY).send({
                    status: false,
                    errors: formattedValidationErrors,
                    data: { }
                });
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
    public async getLeadTable(req: Request, res: Response) {
        try {
            const { search, limit, offset, sortBy, sortOrder } = req.body;
            const filters:any = req.query.filters || {};
            const result = await this.leadService.getLeadTable(search, limit ? parseInt(limit) : 10, offset ? parseInt(offset) : 0, sortBy, sortOrder, filters);
            return res.status(HttpStatusCode.OK).json({ status: true, data: result });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message: error.message, data: {} });
        }
    }

}