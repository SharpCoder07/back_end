import { ModuleService } from '../services/module.service';
import { Request, Response } from 'express';
import { HttpStatusCode } from '../shared/httpStatusCode';

export class ModuleController {
    protected moduleService: ModuleService;
    public constructor() {
        this.moduleService = new ModuleService();
    }
    
    public async index(req: Request, res: Response): Promise<Response> {
        try {
            const modules = await this.moduleService.index();
            return res.status(HttpStatusCode.OK).json({ status: true, data: { modules: modules } });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, data: { error: error.message } });
        }
    }
}