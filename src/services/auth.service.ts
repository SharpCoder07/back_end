import { LoginDto } from "../dto/auth/login.dto";
import { RegisterDto } from "../dto/auth/register.dto";
import { BadRequestException } from "../exceptions/errors/bad.request.exception";
import { NotFoundException } from "../exceptions/errors/not.found.exception";
import { UnauthorizedRequestException } from "../exceptions/errors/unauthorized.request.exception";
import User from "../models/user";
import { UsersService } from "./users.service";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { SystemLogsService } from "../services/system.logs.services";
import { log } from "../config/logger.config";
import { generateResetToken, hashToken } from "../utils/token.utils";
import { ResetPasswordRepository } from "../repositories/reset.password.repository";
import { sendEmail } from "../email/send.email";
import dotenv from "dotenv";
import config from "../config/config";
dotenv.config();

/**
 * Description placeholder
 *
 * @export
 * @class AuthService
 * @typedef {AuthService}
 */
export class AuthService {
    private readonly usersService!: UsersService;
    private readonly logService!: SystemLogsService;
    private readonly resetPasswordRepository!: ResetPasswordRepository;

    constructor() {
        this.usersService = new UsersService();
        this.logService = new SystemLogsService();
        this.resetPasswordRepository = new ResetPasswordRepository();
    }

    public async register(attributes: RegisterDto): Promise<any> {
        try {
            const existingUser = await this.usersService.getByEmail(attributes.email);
            if (existingUser) {
                throw new BadRequestException("Email already registered.")
            }
            const user = await this.usersService.store(attributes);
            if (user) {
                return user;
            } else {
                log.error("Error in register user due to some error occured");
                throw new NotFoundException("Some error occured");
            }

        } catch (error: any) {
            log.error("Error in register user", error);
            if (error.name == 'BadRequestException') {
                throw new BadRequestException(error.message);
            }
            if (error.name == 'NotFoundException') {
                throw new NotFoundException(error.message);
            }
            else {
                throw new Error(error.message);
            }
        }
    }

    public async login(attributes: LoginDto): Promise<any> {
        try {
            const user = await this.usersService.getByEmail(attributes.email);
            if (user) {
                const passwordMatch = await this.isPasswordMatch(attributes.password, user.password);
                if (passwordMatch) {
                    const logData = {
                        actioned_by: user.id,
                        type: 'auth',
                        action: 'login',
                        data: user.email || {},
                        ip_address: attributes.ipAddress,
                        user_agent: attributes.userAgent,
                        message: 'User logged in successfully.'
                    };
                    await this.logService.create(logData);
                    return {
                        id: user.id,
                        email: user.email,
                        company_id: user.company.id,
                        company_name: user.company.name,
                        token: await this.generateAccessToken(user),
                        refreshToken: await this.generateRefreshToken(user),
                        user: await this.usersService.getById(user.id),
                    };
                } else {
                    log.error("Error in login user due to invalid credentials");
                    throw new BadRequestException("Invalid credentials")
                }
            } else {
                log.error("Error in login user due to user not found");
                throw new NotFoundException("User not found");
            }
        } catch (error: any) {
            log.error("Error in login user", error);
            if (error.name == 'BadRequestException') {
                throw new BadRequestException(error.message);
            }
            if (error.name == 'NotFoundException') {
                throw new NotFoundException(error.message);
            }
            else {
                throw new Error(error.message);
            }
        }
    }

    public async refreshToken(attributes: any): Promise<any>{
        try{
            const refreshToken = attributes._refreshToken;
            if(!refreshToken) throw new UnauthorizedRequestException();
            
            const verifyUser = await this.verifyToken(refreshToken, process.env.JWT_REFRESH_TOKEN_SECRET_KEY!);

            return {
                id: verifyUser.id,
                email: verifyUser.email,
                token: await this.generateAccessToken(verifyUser),
            };
        }catch(error: any){
            log.error("Error in refresh token in service", error);
            throw new UnauthorizedRequestException(error.message);
        }
    }

    public async isPasswordMatch(reqPassword: string, password: string): Promise<any> {
        return await bcrypt.compare(reqPassword, password);
    }

    public async generateAccessToken(user: User): Promise<any> {
        const secret: string | any = process.env.JWT_ACCESS_TOKEN_SECRET_KEY;
        return jwt.sign({
            id: user.id,
            name: user?.name,
            email: user?.email,
            company_id: user?.company_id,
            company_name: user?.company?.name,
        }, secret, { expiresIn: '1d' });
    }

    public async generateRefreshToken(user: User): Promise<any> {
        const secret: string | any = process.env.JWT_REFRESH_TOKEN_SECRET_KEY;
        return jwt.sign({
            id: user.id,
            email: user.email,
            company_id: user.company.id,
            company_name: user.company.name,
        }, secret, { expiresIn: '7d' });
    }
    
    public async verifyToken(token: string, secret: string): Promise<any>{
        return jwt.verify(token, secret);
    }

    public async requestPasswordReset(attributes: any): Promise<any> {
        try {
            const user = await this.usersService.getByEmail(attributes.email);
            if (!user) {
                log.error("Error in request password reset due to user not found");
                throw new NotFoundException("User not found");
            }
            const {token, tokenHash, expires} = generateResetToken();
            const reset_password = await this.resetPasswordRepository.store({
                email: user.email,
                token: tokenHash,
                expiredAt: expires,
            });
            if (reset_password) {
                const isLocal = process.env.ENVIRONMENT === 'local';
                const app_url = isLocal ?  `http://${process.env.APP_HOST}:${process.env.APP_PORT}` : `https://${process.env.APP_HOST}` ;
                const subject = 'Password Reset';
                const template = 'reset.password.email';
                const data = {
                    name: user.name,
                    email: user.email,
                    password_reset_link: `${app_url}/reset-password?token=${token}`,
                }
                sendEmail(
                    user.email,
                    subject,
                    template,
                    data
                );
                
                const logData = {
                    actioned_by: user.id,
                    type: 'auth',
                    action: 'request_password_reset',
                    data: user || {},
                    ip_address: attributes.ipAddress,
                    user_agent: attributes.userAgent,
                    message: 'User requested password reset successfully.'
                };
                await this.logService.create(logData);
                return user;
            } else {
                log.error("Error in request password reset due to user not found");
                throw new NotFoundException("User not found");
            }
        } catch (error: any) {
            log.error("Error in request password reset", error);
            if (error.name == 'NotFoundException') {
                throw new NotFoundException(error.message);
            }
            else {
                throw new Error(error.message);
            }
        }
    }

    public async resetPasswordWithToken(attributes: any): Promise<any> {
        try {
            const tokenHash = hashToken(attributes.token);
            const data = await this.resetPasswordRepository.findByResetToken(tokenHash);
            if (!data) throw new Error("Invalid or expired token");
            const user = await this.usersService.getByEmail(data.email || '');
            if (!user) {
                log.error("User not found for email: " + data.email);
                throw new NotFoundException("User not found");
            }
            const passwordMatch = await this.isPasswordMatch(attributes.password, user.password);
            if (passwordMatch) {
                log.error("Error in reset password due to same password");
                throw new BadRequestException("Same password. Please use a different password.")
            }
            attributes.password = await bcrypt.hash(attributes.password, config.SALT_ROUND!);
            const updatedUser = await this.usersService.update(user.id!, attributes);
            if (updatedUser) {
                const logData = {
                    actioned_by: user.id,
                    type: 'auth',
                    action: 'reset_password',
                    data: user || {},
                    ip_address: attributes.ipAddress,
                    user_agent: attributes.userAgent,
                    message: 'User reset password successfully.'
                };
                await this.logService.create(logData);
                return updatedUser;

            } else {
                log.error("Error in reset password due to user not found");
                throw new NotFoundException("User not found");
            }
        } catch (error: any) {
            log.error("Error in reset password", error);
            if (error.name == 'BadRequestException') {
                throw new BadRequestException(error.message);
            }
            if (error.name == 'NotFoundException') {
                throw new NotFoundException(error.message);
            }
            else {
                throw new Error(error.message);
            }
        }
    }

    public async getUserDetails(id: string): Promise<any> {
        try {
            return await this.usersService.getById(id);
        } catch (error: any) {
            log.error("Error in get user details", error);
            if (error.name == 'NotFoundException') {
                throw new NotFoundException(error.message);
            }
            else {
                throw new Error(error.message);
            }
        }
    }
}