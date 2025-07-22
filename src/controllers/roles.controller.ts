import { ErrorResponse } from "../responses/error.response";
import { SuccessResponse } from "../responses/success.response";
import { RolesService } from "../services/roles.service";
import { Request, Response } from 'express';
import { HttpStatusCode } from "../utils/http.status.code";
import { plainToClass, plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { CreateRoleDto } from "../dto/roles/create.role.dto";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { UpdateRoleDto } from "../dto/roles/update.role.dto";

export class RolesController {
    private readonly rolesService!: RolesService;

    constructor() {
        this.rolesService = new RolesService();
    }

    /**
     * 
     * @param req 
     * @param res 
     * @returns 
     */
    public get = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const { search = '', limit, offset, sortBy, sortOrder, filters } = req.query || {};
            const roles = await this.rolesService.getAll(search as string, Number(limit as string), Number(offset as string), sortBy as string, sortOrder as string, filters as any);
            return new SuccessResponse(res, HttpStatusCode.OK, roles, 'Role list');
        } catch (error: any) {
            console.log("Error in getting roles", error);
            return new ErrorResponse(res, error.status || HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    /**
     * 
     * @param req 
     * @param res 
     * @returns 
     */
    public store = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> => {
        const dto = plainToInstance(CreateRoleDto, req.body.data || {})
        const errors = await validate(dto);
        if (errors.length > 0) {
            return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
        }
        try{
            const role = await this.rolesService.store(dto)
            if(role){
                return new SuccessResponse(res, HttpStatusCode.CREATED, role, 'Role created.');
            }
            else{
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST));
            }
        } catch (error: any) {
            console.log("Error in store role", error)
            return new ErrorResponse(res, error.status || HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    /**
     * 
     * @param req 
     * @param res 
     * @returns 
     */
    public update = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> => {
        const errors = await validate(plainToClass(UpdateRoleDto, req.body.data || {}));
        if (errors.length > 0) {
            return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
        }
        try{
            const role = await this.rolesService.update(req.params.id, req.body.data)
            if(role){
                return new SuccessResponse(res, HttpStatusCode.OK, role, 'Role updated.');
            }
            else{
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST));
            }
        } catch (error: any) {
            console.log("Error in update role", error)
            return new ErrorResponse(res, error.status || HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public delete = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const res = await this.rolesService.delete(req.params.id, req.body.data || {});
            if (res) {
                return new SuccessResponse(res, HttpStatusCode.OK, [], 'Role deleted');
            } else {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No roles found");
            }
        } catch (error: any) {
            console.log("Error in delete role", error)
            return new ErrorResponse(res, error.status || HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public list = async(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const roles = await this.rolesService.list();
            return new SuccessResponse(res, HttpStatusCode.OK, roles, 'Roles list');
        } catch (error: any) {
            console.log("Error in list role", error)
            return new ErrorResponse(res, error.status || HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}