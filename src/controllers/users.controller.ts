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
import { ChangePasswordDto } from "../dto/auth/change.password.dto";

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
            const { search = '', limit, offset, sortBy, sortOrder, filters } = req.query || {};
            const users = await this.usersService.getAll(search as string, Number(limit as string), Number(offset as string), sortBy as string, sortOrder as string, filters as any);
            return new SuccessResponse(res, HttpStatusCode.OK, users, 'Users list');
        } catch (error: any) {
            console.error("Error in list user", error)
            return new ErrorResponse(res, error.status || HttpStatusCode.INTERNAL_SERVER_ERROR, [], HttpStatusCode.getMessage(HttpStatusCode.INTERNAL_SERVER_ERROR));
        }
    }

    /**
     * 
     * @param req 
     * @param res 
     * @returns 
     */
    public store = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> => {
        try {
            const errors = await validate(plainToClass(CreateUserDto, req.body.data || {}));
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const user = await this.usersService.store(req.body.data || {});
            if (user) {
                return new SuccessResponse(res, HttpStatusCode.CREATED, user, 'User created successfully.');
            } else {
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST));
            }
        } catch (error: any) {
            console.error("Error in store user", error);
            return new ErrorResponse(res, error.status || HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    /**
     * 
     * @param req 
     * @param res 
     * @returns 
     */
    public getById = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const user = await this.usersService.getById(req.params.id);
            if (user) {
                return new SuccessResponse(res, HttpStatusCode.OK, user, 'User fetched.');
            } else {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "User not found");
            }
        } catch (error: any) {
            console.error(error);
            return new ErrorResponse(res, error.status || HttpStatusCode.INTERNAL_SERVER_ERROR, [], HttpStatusCode.getMessage(HttpStatusCode.INTERNAL_SERVER_ERROR));
        }
    }

    /**
     * 
     * @param req 
     * @param res 
     * @returns 
     */
    public update = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> => {
        try {
            const updateUserDto = plainToInstance(UpdateUserDto, { ...req.body.data, id: req.params.id }) as unknown as UpdateUserDto;
            const errors = await validate(updateUserDto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const user = await this.usersService.update(req.params.id, updateUserDto);
            if (user) {
                return new SuccessResponse(res, HttpStatusCode.OK, user, 'User updated successfully.');
            } else {
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST));
            }
        } catch (error: any) {
            console.error("Error in update user", error);
            return new ErrorResponse(res, error.status || HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    /**
     *
     * @param req
     * @param res
     * @returns
     */
    public list = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const user = await this.usersService.list(req?.body?.data || {});
            if (!user) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "User not found");
            } else {
                return new SuccessResponse(res, HttpStatusCode.OK, user, 'User list retrieved successfully.');
            }
        } catch (error: any) {
            console.error(error);
            return new ErrorResponse(res, error.status || HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    
    /**
     * Description placeholder
     *
     * @async
     * @param {Request} req 
     * @param {Response} res 
     * @returns {Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse>} 
     */
    public changePassword = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> => {
        try {
            const errors = await validate(plainToClass(ChangePasswordDto, req.body.data || {}));
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const user = await this.usersService.changePassword(req.user?.id, req.body.data || {});
            if (user) {
                return new SuccessResponse(res, HttpStatusCode.OK, user, 'User change password successful.');
            }
            else {
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST));
            }

        } catch (error: any) {
            return new ErrorResponse(res, error.status || HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}