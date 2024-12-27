import { ErrorResponse } from "../responses/error.response";
import { SuccessResponse } from "../responses/success.response";
import { PermissionService } from "../services/permission.service";
import { Request, Response } from 'express';
import { HttpStatusCode } from "../utils/http.status.code";
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";
import { CreatePermissionDto } from "../dto/permissions/create.permission.dto";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { UpdatePermissionDto } from "../dto/permissions/update.permission.dto";

export class PermissionsController {
    private readonly permissionsService!: PermissionService;

    constructor() {
        this.permissionsService = new PermissionService();
    }

    /**
     * 
     * @param req 
     * @param res 
     * @returns 
     */
    public get = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const permissions = await this.permissionsService.getAll();
            if (permissions.length > 0) {
                return new SuccessResponse(res, HttpStatusCode.OK, permissions, 'Permissions list');
            } else {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No permissions found");
            }
        } catch (error: any) {
            console.log(error)
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], HttpStatusCode.getMessage(HttpStatusCode.INTERNAL_SERVER_ERROR));
        }
    }

    /**
     * 
     * @param req 
     * @param res 
     * @returns 
     */
    public store = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> => {
        try{
            const errors = await validate(plainToClass(CreatePermissionDto, req.body.data || {}));
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const permission = await this.permissionsService.store(req.body.data || {});
            if(permission){
                return new SuccessResponse(res, HttpStatusCode.OK, permission, 'Permission created successfully.');
            }else{
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST));
            }
        }catch(error: any){
            console.log(error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], HttpStatusCode.getMessage(HttpStatusCode.INTERNAL_SERVER_ERROR));
        }
    }

    /**
     * 
     * @param req 
     * @param res 
     * @returns 
     */
    public getById = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try{
            const permission = await this.permissionsService.getById(req.params.id);
            if(permission){
                return new SuccessResponse(res, HttpStatusCode.OK, permission, 'Permission fetched.');
            }else{
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Permission not found");
            }
        }catch(error: any){
            console.log(error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], HttpStatusCode.getMessage(HttpStatusCode.INTERNAL_SERVER_ERROR));
        }
    }

    /**
     * 
     * @param req 
     * @param res 
     * @returns 
     */
    public update = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> => {
        try{
            const errors = await validate(plainToClass(UpdatePermissionDto, req.body.data || {}));
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const permission = await this.permissionsService.update(req.params.id, req.body.data || {});
            if(permission){
                return new SuccessResponse(res, HttpStatusCode.OK, permission, 'Permission updated successfully.');
            }else{
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST));
            }
        }catch(error: any){
            console.log(error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], HttpStatusCode.getMessage(HttpStatusCode.INTERNAL_SERVER_ERROR));
        }
    }
    /**
     * 
     * @param req 
     * @param res 
     * @returns 
     */
    public async destroy(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = req.params.id;
            const result = await this.permissionsService.destroy(id, req.body.data);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Permission not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Permission deleted successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}