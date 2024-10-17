import "reflect-metadata";

import { validate, ValidationError } from "class-validator";
import { RegisterDto } from "../../dto/auth/register.dto";
import { UsersService } from "../../services/users.service";
import { Request, Response } from 'express';
import { classToPlain, plainToClass } from "class-transformer";
import { ValidationErrorResponse } from "../../responses/validation.error.response";
import { SuccessResponse } from "../../responses/success.response";
import { ErrorResponse } from "../../responses/error.response";
import { LoginDto } from "../../dto/auth/login.dto";
import { AuthService } from "../../services/auth.service";
import { UserDao } from "../../dao/user.dao";
import { HttpStatusCode } from "../../utils/http.status.code";
import { log } from "../../config/logger.config";
import { SystemLogsService } from "../../services/system.logs.services";
/**
 * Description placeholder
 *
 * @export
 * @class AuthController
 * @typedef {AuthController}
 */
const logsService = new SystemLogsService();
export class AuthController {
    public usersService!: UsersService;
    public authService!: AuthService;

    constructor() {
        this.usersService = new UsersService();
        this.authService = new AuthService();
    }

    /**
     * 
     * @param req 
     * @param res 
     * @returns 
     */
    public register = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> => {
        try {
            const errors = await validate(plainToClass(RegisterDto, req.body.data || {}));
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const user = await this.authService.register(req.body.data || {});
            if (user) {
                return new SuccessResponse(res, HttpStatusCode.CREATED, user, 'User registration successful.');
            }
            else {
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST));
            }

        } catch (error: any) {
            return new ErrorResponse(res, error.status || HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }

    }

    /**
     * 
     * @param req 
     * @param res 
     * @returns 
     */
    public login = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> => {
        try {
            const errors = await validate(plainToClass(LoginDto, req.body.data || {}));
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const login = await this.authService.login(req.body.data || {});

            if(login){
                // const logData = {
                //     actioned_by: login.id,
                //     type: 'auth',
                //     action: 'login',
                //     data:req.body.data?.email || {},
                //     ip_address: req.headers['x-forwarded-for'] 
                //         ? (Array.isArray(req.headers['x-forwarded-for']) ? req.headers['x-forwarded-for'][0] : req.headers['x-forwarded-for'])
                //         : req.socket.remoteAddress,
                //     user_agent: req.headers['user-agent'],
                //     message: 'User logged in successfully.'
                // };
                // await logsService.create(logData);
                
                return new SuccessResponse(res, HttpStatusCode.OK, login, 'User logged in successfully.');
            }else{
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST));
            }
        }
        catch (error: any) {
            log.error("Error in login user", error);
            return new ErrorResponse(res, error.status || HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    /**
     * 
     * @param req 
     * @param res 
     * @returns 
     */
    public refreshToken = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse > => {
        return new SuccessResponse(res, HttpStatusCode.OK, [], 'New refresh token');
    }
}

