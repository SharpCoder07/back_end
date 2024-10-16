import { ErrorResponse } from "../responses/error.response";
import { SuccessResponse } from "../responses/success.response";
import { RolesService } from "../services/roles.service";
import { Request, Response } from 'express';
import { HttpStatusCode } from "../utils/http.status.code";
import { plainToClass } from "class-transformer";
import { RoleDao } from "../dao/role.dao";
import { validate } from "class-validator";
import { CreateRoleDto } from "../dto/roles/create.role.dto";
import { ValidationErrorResponse } from "../responses/validation.error.response";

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
    public get = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const roles = await this.rolesService.getAll();
            if (roles.length > 0) {
                const rolesDao = roles.map((role: { get: (arg0: { plain: boolean; }) => any; }) => plainToClass(RoleDao, role.get({plain: true})));
                return new SuccessResponse(res, HttpStatusCode.OK, rolesDao, 'Roles list');
            } else {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No roles found");
            }
        } catch (error: any) {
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
        const errors = await validate(plainToClass(CreateRoleDto, req.body.data || {}));
        if (errors.length > 0) {
            return new ValidationErrorResponse(res, HttpStatusCode.BAD_REQUEST, errors);
        }
        try{
            const role = await this.rolesService.store(req.body.data)
            if(role){
                return new SuccessResponse(res, HttpStatusCode.CREATED, role, 'Role created.');
            }
            else{
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST));
            }
        } catch (error: any) {
            return new ErrorResponse(res, error.status || HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    // /**
    //  * 
    //  * @param req 
    //  * @param res 
    //  * @returns 
    //  */
    // public getByName = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
    //     try{
    //         const role = await this.rolesService.getByName(req.body.name);
    //         return new SuccessResponse(res, HttpStatusCode.OK, role, 'Role fetched.');
    //     }catch{
    //         return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], HttpStatusCode.getMessage(HttpStatusCode.INTERNAL_SERVER_ERROR));
    //     }

    // }

    // /**
    //  * 
    //  * @param req '
    //  * @param res 
    //  * @returns 
    //  */
    // public getById = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
    //     try{
    //         const role = await this.rolesService.getById(req.body.id);
    //         return new SuccessResponse(res, HttpStatusCode.OK, role, 'Role fetched.');
    //     }catch{
    //         return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], HttpStatusCode.getMessage(HttpStatusCode.INTERNAL_SERVER_ERROR));
    //     }
    // }

    public update = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> => {
        const errors = await validate(plainToClass(CreateRoleDto, req.body.data || {}));
        if (errors.length > 0) {
            return new ValidationErrorResponse(res, HttpStatusCode.BAD_REQUEST, errors);
        }
        try{
            console.log(req.body)
            const role = await this.rolesService.update(req.params.id, req.body.data)
            if(role){
                return new SuccessResponse(res, HttpStatusCode.OK, role, 'Role updated.');
            }
            else{
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST));
            }
        } catch (error: any) {
            return new ErrorResponse(res, error.status || HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}