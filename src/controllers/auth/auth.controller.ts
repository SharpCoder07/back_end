import "reflect-metadata";

import { validate, ValidationError } from "class-validator";
import { RegisterDto } from "../../dto/auth/register.dto";
import { UsersService } from "../../services/users.service";
import { Request, Response } from 'express';
import { plainToClass, plainToInstance } from "class-transformer";
import { ValidationErrorResponse } from "../../responses/validation.error.response";
import { SuccessResponse } from "../../responses/success.response";
import { ErrorResponse } from "../../responses/error.response";
import { LoginDto } from "../../dto/auth/login.dto";
import { AuthService } from "../../services/auth.service";
import { HttpStatusCode } from "../../utils/http.status.code";
import { log } from "../../config/logger.config";
import { RequestPasswordResetDto } from "../../dto/auth/request.password.reset";
import { ResetPasswordDto } from "../../dto/auth/reset.password.dto";
import { ChangePasswordDto } from "../../dto/auth/change.password.dto";

/**
 * Description placeholder
 *
 * @export
 * @class AuthController
 * @typedef {AuthController}
 */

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
                res.cookie('_refreshToken', login.refreshToken, { httpOnly: true, secure: true, sameSite: 'none', path: '/' });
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
     * Description placeholder
     *
     * @async
     * @param {Request} req 
     * @param {Response} res 
     * @returns {Promise<SuccessResponse | ErrorResponse >} 
     */
    public refreshToken = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse > => {
        try{
            const refreshToken = await this.authService.refreshToken(req.cookies);
            return new SuccessResponse(res, HttpStatusCode.OK, refreshToken, 'New refresh token');
        }catch(error: any){
            log.error("Error in refresh token", error);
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
    public requestPasswordReset = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> => {
        try {
            const dto = plainToClass(RequestPasswordResetDto, req.body.data || {});
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const token = await this.authService.requestPasswordReset(dto);
            if (token) {
                return new SuccessResponse(res, HttpStatusCode.OK, token, 'User password reset request successful.');
            }
            else {
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST));
            }
        } catch (error: any) {
            log.error("Error in request password reset", error);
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
    public resetPasswordWithToken = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> => {
        try {
            console.log("Requesting password reset with data:", req.body.data);
            const dto = plainToInstance(ResetPasswordDto, req.body.data || {});
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const user = await this.authService.resetPasswordWithToken(dto);
            if (user) {
                return new SuccessResponse(res, HttpStatusCode.OK, user, 'User reset password successful.');
            }
            else {
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST));
            }

        } catch (error: any) {
            return new ErrorResponse(res, error.status || HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    
    
    /**
     * Description placeholder
     *
     * @async
     * @param {Request} req 
     * @param {Response} res 
     * @returns {Promise<SuccessResponse | ErrorResponse>} 
     */
    public getUserDetails = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const user = await this.authService.getUserDetails(req.params.id);
            if (user) {
                return new SuccessResponse(res, HttpStatusCode.OK, user, 'User details fetched successfully.');
            }
            else {
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST));
            }
        } catch (error: any) {
            return new ErrorResponse(res, error.status || HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}

