import { LeadService } from "../services/lead.service";
import { Request, Response } from "express";
import { HttpStatusCode } from '../shared/httpStatusCode';
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";
import { CreateLeadDto, UpdateLeadDto } from "../dtos/lead.dto";
export class LeadController {


    constructor( protected leadService: LeadService) {}

    async index(req: Request, res: Response) {
       try {
       const result = await this.leadService.index();
       res.status(HttpStatusCode.OK).json({ status: true, data:{message:'Leads retrieved successfully', lead: result} });
       } catch (error:Error | any) {
        res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, data:{message:'Something went wrong', error: error.message} });
       }
    }

    async show(req: Request, res: Response) {
       try {
        const id = parseInt(req.params.id);
       const result = await this.leadService.show(id);
       res.status(HttpStatusCode.OK).json({ status: true, data:{message:'Lead retrieved successfully', lead: result} });
       } catch (error:Error | any) {
        res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, data: {message:'Something went wrong', error: error.message} });
       }
    }

    async create( req: Request, res: Response) {
        try {
            req.body.data.status = "1";
            const data = plainToClass(CreateLeadDto, req.body.data);
            const errors = await validate(data);

            if (errors.length > 0) {
                return res.status(HttpStatusCode.UNPROCESSABLE_ENTITY).send({
                    status: false,
                    data: {
                        errors: errors.map(err => ({
                            field: err.property,
                            error: err.constraints
                        }))
                    }
                });
            }
            const result = await this.leadService.create(data);
            res.status(HttpStatusCode.CREATED).json({ status: true, data: { message: 'Lead created successfully', lead: result} });
        } catch (error:Error | any) {
            res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, data: { message: 'Something went wrong', error: error.message} });
        }
    }

    async update(req: Request, res: Response) {
       try {
        const id = parseInt(req.params.id);
        const data: UpdateLeadDto = req.body.data;
        const result = await this.leadService.update(id, data);
        res.status(HttpStatusCode.OK).json({ status: true, data: { message: 'Lead updated successfully', lead: result} });
       } catch (error:Error | any) {
        res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, data: { message: 'Something went wrong', error: error.message} });
       }
    }

    async delete(req: Request, res: Response) {
       try {
        const id = parseInt(req.params.id);
        const result = await this.leadService.delete(id);
        if(!result)
        {
            return res.status(HttpStatusCode.NOT_FOUND).json({ status: false, data: { message: 'Lead not found'} });
        }
        res.status(HttpStatusCode.OK).json({ status: true, data: { message: 'Lead deleted successfully'} });
       } catch (error:Error | any) {
        res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, data: { message: 'Something went wrong', error: error.message} });
       }
    }
    async uploadFile(req: Request, res: Response) {
        try {
           if (!req.file) {
               return res.status(HttpStatusCode.UNPROCESSABLE_ENTITY).json({ status: false, message: 'The file field is required' });
           }
           const response = await this.leadService.uploadFile(req.file.path);
           res.status(HttpStatusCode.CREATED).send({ status: true, message: "File uploaded successfully", data: response });
        } catch (error:Error | any) {
           res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).send({ status: false, message: "Something went wrong", error: error.message });
        }
   }
   async getLeadTable(req: Request, res: Response) {
       try {
           const { search, limit, offset, sortBy, sortOrder } = req.body;
           const result = await this.leadService.getLeadTable(search, limit ? parseInt(limit) : 10, offset ? parseInt(offset) : 0, sortBy, sortOrder);
           return res.status(HttpStatusCode.OK).json({ status: true, data: result });
       } catch (error: Error | any) {
           return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message: error.message });
       }
   }

}