import { ErrorResponse } from "../responses/error.response";
import { SuccessResponse } from "../responses/success.response";
import { UsersService } from "../services/users.service";
import { Request, Response } from 'express';
import { HttpStatusCode } from "../utils/http.status.code";
import { plainToClass, plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { CreateUserDto } from "../dto/users/create.user.dto";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { UpdateUserDto } from "../dto/users/update.user.dto";

export class UsersController {
    private readonly usersService!: UsersService;

    constructor() {
        this.usersService = new UsersService();
    }

    /**
     * 
     * @param req 
     * @param res 
     * @returns 
     */
    public get = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const users = await this.usersService.getAll();
            if (users.length > 0) {
                return new SuccessResponse(res, HttpStatusCode.OK, users, 'Users list');
            } else {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No users found");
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
            const errors = await validate(plainToClass(CreateUserDto, req.body.data || {}));
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const user = await this.usersService.store(req.body.data || {});
            if(user){
                return new SuccessResponse(res, HttpStatusCode.OK, user, 'User created successfully.');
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
            const user = await this.usersService.getById(req.params.id);
            if(user){
                return new SuccessResponse(res, HttpStatusCode.OK, user, 'User fetched.');
            }else{
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "User not found");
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
            const userId = req.params.id;
            const data = req.body.data;
            const updateUserDtoArray = plainToInstance(UpdateUserDto, { ...req.body.data, id: userId }); 
            console.log("dto array", updateUserDtoArray)
            const updateUserDto = updateUserDtoArray;
            const errors = await validate(updateUserDto);            
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const user = await this.usersService.update(userId, updateUserDto[0]);
            if(user){
                return new SuccessResponse(res, HttpStatusCode.OK, user, 'User updated successfully.');
            }else{
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST));
            }
        }catch(error: any){
            console.log(error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], HttpStatusCode.getMessage(HttpStatusCode.INTERNAL_SERVER_ERROR));
        }    
    }
}