import { ModuleService } from '../services/module.service';
import { Request, Response } from 'express';
import { HttpStatusCode } from '../utils/http.status.code';
import { plainToClass } from 'class-transformer';
import { validate } from 'class-validator';
import { ModuleCreateDto } from '../dtos/module/module.create.dto';
import { formatValidationErrors } from '../shared/errorFormatter';

export class ModuleController {
    protected moduleService: ModuleService;
    public constructor() {
        this.moduleService = new ModuleService();
    }
    
    public async index(req: Request, res: Response): Promise<Response> {
        try {
            const modules = await this.moduleService.index();
            return res.status(HttpStatusCode.OK).json({ status: true, data: modules , message: "Modules retrieved successfully" });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, error: error.message, data: { } });
        }
    }
    public async show(req: Request, res: Response): Promise<Response> {
        try {
            const id = Number(req.params.id);
            const module = await this.moduleService.show(id);
            if (!module) {
                return res.status(HttpStatusCode.NOT_FOUND).json({ status: false,  message: "Module not found", data: { } });
            }
            return res.status(HttpStatusCode.OK).json({ status: true, data: module, message: "Module retrieved successfully" });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, error: error.message, data: { } });
        }
    }
    public async create(req: Request, res: Response): Promise<Response> {
        try {
            const data = req.body.data || {};
            const module = plainToClass(ModuleCreateDto, data);
            const errors = await validate(module);
            if (errors.length > 0) {
                const formattedErrors = formatValidationErrors(errors);
                return res.status(HttpStatusCode.UNPROCESSABLE_ENTITY).json({ status: false, errors: formattedErrors, data: { } });
            }
            const createdModule = await this.moduleService.create(module);
            if (!createdModule) {
                return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false,  message: "Failed to create module" , data: {} });
            }
            return res.status(HttpStatusCode.CREATED).json({ status: true, message: "Module created successfully", data: { } });
        } catch (error: Error | any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, error: error.message, data: { } });
        }
    }
}