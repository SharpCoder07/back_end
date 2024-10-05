"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const bad_request_exception_1 = require("../exceptions/errors/bad.request.exception");
const not_found_exception_1 = require("../exceptions/errors/not.found.exception");
const users_service_1 = require("./users.service");
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const SALT_ROUND = 10;
/**
 * Description placeholder
 *
 * @export
 * @class AuthService
 * @typedef {AuthService}
 */
class AuthService {
    constructor() {
        this.usersService = new users_service_1.UsersService();
    }
    async register(attributes) {
        try {
            const existingUser = await this.usersService.getByEmail(attributes.email);
            if (existingUser) {
                throw new bad_request_exception_1.BadRequestException("Email already registered.");
            }
            attributes.password = await bcrypt_1.default.hash(attributes.password, SALT_ROUND);
            return await this.usersService.store(attributes);
        }
        catch (error) {
            console.error("Error in register user:", error.message);
            if (error.name == 'BadRequestException') {
                throw new bad_request_exception_1.BadRequestException(error.message);
            }
            if (error.name == 'NotFoundException') {
                throw new not_found_exception_1.NotFoundException(error.message);
            }
            else {
                throw new Error(error.message);
            }
        }
    }
    async login(attributes) {
        try {
            const user = await this.usersService.getByEmail(attributes.email);
            if (user) {
                const passwordMatch = await this.isPasswordMatch(attributes.password, user.password);
                if (passwordMatch) {
                    return {
                        email: user.email,
                        token: await this.generateAccessToken(user),
                        refreshtoken: await this.generateRefreshToken(user)
                    };
                }
                else {
                    throw new bad_request_exception_1.BadRequestException("Invalid credentials");
                }
            }
            else {
                throw new not_found_exception_1.NotFoundException("User not found");
            }
        }
        catch (error) {
            console.error("Error in register user:", error.message);
            if (error.name == 'BadRequestException') {
                throw new bad_request_exception_1.BadRequestException(error.message);
            }
            if (error.name == 'NotFoundException') {
                throw new not_found_exception_1.NotFoundException(error.message);
            }
            else {
                throw new Error(error.message);
            }
        }
    }
    async isPasswordMatch(reqPassword, password) {
        return await bcrypt_1.default.compare(reqPassword, password);
    }
    async generateAccessToken(user) {
        const secret = process.env.JWT_ACCESS_TOKEN_SECRET_KEY;
        return jsonwebtoken_1.default.sign({
            id: user.id,
            email: user.email
        }, secret, { expiresIn: '1d' });
    }
    async generateRefreshToken(user) {
        const secret = process.env.JWT_REFRESH_TOKEN_SECRET_KEY;
        return jsonwebtoken_1.default.sign({
            id: user.id,
            email: user.email
        }, secret, { expiresIn: '1m' });
    }
}
exports.AuthService = AuthService;
//# sourceMappingURL=auth.service.js.map