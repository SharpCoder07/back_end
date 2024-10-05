"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
require("reflect-metadata");
const class_validator_1 = require("class-validator");
const register_dto_1 = require("../../dto/auth/register.dto");
const users_service_1 = require("../../services/users.service");
const class_transformer_1 = require("class-transformer");
const validation_error_response_1 = require("../../responses/validation.error.response");
const success_response_1 = require("../../responses/success.response");
const error_response_1 = require("../../responses/error.response");
const login_dto_1 = require("../../dto/auth/login.dto");
const auth_service_1 = require("../../services/auth.service");
const HttpStatusCode_1 = require("../../utils/HttpStatusCode");
const user_dao_1 = require("../../dao/user.dao");
/**
 * Description placeholder
 *
 * @export
 * @class AuthController
 * @typedef {AuthController}
 */
class AuthController {
    constructor() {
        /**
         *
         * @param req
         * @param res
         * @returns
         */
        this.register = async (req, res) => {
            try {
                const errors = await (0, class_validator_1.validate)((0, class_transformer_1.plainToClass)(register_dto_1.RegisterDto, req.body.data));
                if (errors.length > 0) {
                    return new validation_error_response_1.ValidationErrorResponse(res, HttpStatusCode_1.HttpStatusCode.INTERNAL_SERVER_ERROR, errors);
                }
                const user = await this.authService.register(req.body.data);
                if (user) {
                    const userDao = (0, class_transformer_1.plainToClass)(user_dao_1.UserDao, user);
                    return new success_response_1.SuccessResponse(res, HttpStatusCode_1.HttpStatusCode.CREATED, userDao, 'User registration successful.');
                }
                else {
                    return new error_response_1.ErrorResponse(res, HttpStatusCode_1.HttpStatusCode.BAD_REQUEST, [], HttpStatusCode_1.HttpStatusCode.getMessage(HttpStatusCode_1.HttpStatusCode.BAD_REQUEST));
                }
            }
            catch (error) {
                return new error_response_1.ErrorResponse(res, error.status, [], error.message);
            }
        };
        /**
         *
         * @param req
         * @param res
         * @returns
         */
        this.login = async (req, res) => {
            try {
                const errors = await (0, class_validator_1.validate)((0, class_transformer_1.plainToClass)(login_dto_1.LoginDto, req.body.data));
                if (errors.length > 0) {
                    return new validation_error_response_1.ValidationErrorResponse(res, HttpStatusCode_1.HttpStatusCode.INTERNAL_SERVER_ERROR, errors);
                }
                const login = await this.authService.login(req.body.data);
                return new success_response_1.SuccessResponse(res, HttpStatusCode_1.HttpStatusCode.OK, login, 'User logged in successfully.');
            }
            catch (error) {
                return new error_response_1.ErrorResponse(res, error.status, [], error.message);
            }
        };
        /**
         *
         * @param req
         * @param res
         * @returns
         */
        this.refreshToken = async (req, res) => {
            return new success_response_1.SuccessResponse(res, HttpStatusCode_1.HttpStatusCode.OK, [], 'New refresh token');
        };
        this.usersService = new users_service_1.UsersService();
        this.authService = new auth_service_1.AuthService();
    }
}
exports.AuthController = AuthController;
//# sourceMappingURL=auth.controller.js.map