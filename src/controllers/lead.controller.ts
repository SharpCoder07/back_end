import { LeadService } from "../services/lead.service";
import { Request, Response } from "express";
import { HttpStatusCode } from '../shared/httpStatusCode';
export class LeadController {

    private leadService: LeadService;
    constructor() {
        this.leadService = new LeadService();
    }

    async index(req: Request, res: Response) {
       try {
       const result = await this.leadService.index();
       res.status(HttpStatusCode.OK).json({ status: true, data: result, 'message': 'Leads retrieved successfully' });
       } catch (error:Error | any) {
        res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message:'Something went wrong', error: error.message });
       }
    }

    async show(req: Request, res: Response) {
       try {
        const id = parseInt(req.params.id);
       const result = await this.leadService.show(id);
       res.status(HttpStatusCode.OK).json({ status: true, data: result, message: 'Lead retrieved successfully' });
       } catch (error:Error | any) {
        res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message:'Something went wrong', error: error.message });
       }
    }

    async create(data: any, req: Request, res: Response) {
        try {
            const result = await this.leadService.create(data);
            res.status(HttpStatusCode.CREATED).json({ status: true, data: result, message: 'Lead created successfully' });
        } catch (error:Error | any) {
            res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message: 'Something went wrong', error: error.message });
        }
    }

    async update(req: Request, res: Response) {
       try {
        const id = parseInt(req.params.id);
        const data = req.body;
        const result = await this.leadService.update(id, data);
        res.status(HttpStatusCode.OK).json({ status: true, data: result, message: 'Lead updated successfully' });
       } catch (error:Error | any) {
        res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message:'Something went wrong', error: error.message });
       }
    }

    async delete(req: Request, res: Response) {
       try {
        const id = parseInt(req.params.id);
        const result = await this.leadService.delete(id);
        res.status(HttpStatusCode.OK).json({ status: true, data: result , message: 'Lead deleted successfully'});
       } catch (error:Error | any) {
        res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, message: 'Something went wrong', error: error.message });
       }
    }

}