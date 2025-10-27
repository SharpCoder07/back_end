import { ModuleService } from '../services/module.service';
import { Request, Response } from 'express';
import { HttpStatusCode } from '../utils/http.status.code';
import { plainToClass } from 'class-transformer';
import { validate } from 'class-validator';
import { ModuleCreateDto } from '../dto/module/module.create.dto';
import { ValidationErrorResponse } from '../responses/validation.error.response';
import { ErrorResponse } from '../responses/error.response';
import { SuccessResponse } from '../responses/success.response';

export class ModulesController {
    public moduleService: ModuleService;
    public constructor() {
        this.moduleService = new ModuleService();
    }

    public index = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            console.log("Fetching all active modules - Controller");
            const modules = await this.moduleService.index();
            if (!modules) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Modules not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, modules, "Modules retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public show = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const id = Number(req.params.id);
            const module = await this.moduleService.show(id);
            if (!module) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Module not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, module, "Module retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public create = async (req: Request, res: Response): Promise<ValidationErrorResponse | SuccessResponse | ErrorResponse> => {
        try {
            const data = req.body.data || {};
            const module = plainToClass(ModuleCreateDto, data);
            const errors = await validate(module);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const createdModule = await this.moduleService.create(module);
            if (!createdModule) {
               return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Module not created");
            }
            return new SuccessResponse(res, HttpStatusCode.CREATED, createdModule, "Module created successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, error.message);
        }
    }

    public update = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> => {
        try {
            const data = req.body.data || {};
            const id = Number(req.params.id);
            const module = plainToClass(ModuleCreateDto, data);
            const errors = await validate(module);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const updatedModule = await this.moduleService.update(id, module);
            if (!updatedModule) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Module not updated");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, updatedModule, "Module updated successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, error.message);
        }
    }

    public destroy = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const id = Number(req.params.id);
            const deletedModule = await this.moduleService.destroy(id, req.body.data || {});
            if (!deletedModule) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Module not deleted");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, deletedModule, "Module deleted successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, error.message);
        }
    }

    public list = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const search = req.query.search as string | undefined;
            const modules = await this.moduleService.list(search);
            if (modules.length > 0) {
                return new SuccessResponse(res, HttpStatusCode.OK, modules, 'Modules list retrieved successfully');
            } else {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No Module found");
            }
        } catch (error: any) {
            console.log("Error in list user", error)
            return new ErrorResponse(res, error.status || HttpStatusCode.INTERNAL_SERVER_ERROR, [], HttpStatusCode.getMessage(HttpStatusCode.INTERNAL_SERVER_ERROR));
        }
    }
}