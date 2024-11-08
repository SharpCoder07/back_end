import { plainToClass } from "class-transformer";
import { LoginDto } from "../dto/auth/login.dto";
import { RegisterDto } from "../dto/auth/register.dto";
import { BadRequestException } from "../exceptions/errors/bad.request.exception";
import { NotFoundException } from "../exceptions/errors/not.found.exception";
import { UnauthorizedRequestException } from "../exceptions/errors/unauthorized.request.exception";
import User from "../models/user";
import { UsersService } from "./users.service";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { UserDao } from "../dao/user.dao";
import { SystemLogsService } from "../services/system.logs.services";
const SALT_ROUND = 10;

/**
 * Description placeholder
 *
 * @export
 * @class AuthService
 * @typedef {AuthService}
 */
const logsService = new SystemLogsService();
export class AuthService {
    private readonly usersService!: UsersService;
    constructor() {
        this.usersService = new UsersService();
    }

    public async register(attributes: RegisterDto): Promise<any> {
        try {
            const existingUser = await this.usersService.getByEmail(attributes.email);
            if (existingUser) {
                throw new BadRequestException("Email already registered.")
            }
            attributes.password = await bcrypt.hash(attributes.password, SALT_ROUND);
            const user = await this.usersService.store(attributes);
            if (user) {
                return plainToClass(UserDao, user.get({ plain: true }));
            } else {
                throw new NotFoundException("Some error occured");
            }

        } catch (error: any) {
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

    public async login(attributes: LoginDto, ipAddress: string, userAgent: string, userId: number): Promise<any> {
        try {
            const user = await this.usersService.getByEmail(attributes.email);
            if (user) {
                const passwordMatch = await this.isPasswordMatch(attributes.password, user.password);
                if (passwordMatch) {
                    const logData = {
                        actioned_by: userId,
                        type: 'auth',
                        action: 'login',
                        data: attributes?.email || {},
                        ip_address: ipAddress,
                        user_agent: userAgent,
                        message: 'User logged in successfully.'
                    };
                    await logsService.create(logData);
                    return {
                        id: user.id,
                        email: user.email,
                        token: await this.generateAccessToken(user),
                        refreshToken: await this.generateRefreshToken(user),
                    };
                } else {
                    throw new BadRequestException("Invalid credentials")
                }
            } else {
                throw new NotFoundException("User not found");
            }
        } catch (error: any) {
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
            console.log("refresh token: " , refreshToken)
            if(!refreshToken) throw new UnauthorizedRequestException();
            
            const verifyUser = await this.verifyToken(refreshToken, process.env.JWT_REFRESH_TOKEN_SECRET_KEY!);
            return {
                id: verifyUser.id,
                email: verifyUser.email,
                token: await this.generateAccessToken(verifyUser),
            };
        }catch(error: any){
            throw new Error(error.message);
        }
    }

    public async isPasswordMatch(reqPassword: string, password: string): Promise<any> {
        return await bcrypt.compare(reqPassword, password);
    }

    public async generateAccessToken(user: User): Promise<any> {
        const secret: string | any = process.env.JWT_ACCESS_TOKEN_SECRET_KEY;
        return jwt.sign({
            id: user.id,
            email: user.email
        }, secret, { expiresIn: '30m' });
    }

    public async generateRefreshToken(user: User): Promise<any> {
        const secret: string | any = process.env.JWT_REFRESH_TOKEN_SECRET_KEY;
        return jwt.sign({
            id: user.id,
            email: user.email
        }, secret, { expiresIn: '7d' });
    }
    
    public async verifyToken(token: string, secret: string): Promise<any>{
        return jwt.verify(token, secret);
    }
}