"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersController = void 0;
const error_response_1 = require("../responses/error.response");
const success_response_1 = require("../responses/success.response");
const users_service_1 = require("../services/users.service");
const HttpStatusCode_1 = require("../utils/HttpStatusCode");
const class_transformer_1 = require("class-transformer");
const user_dao_1 = require("../dao/user.dao");
class UsersController {
    constructor() {
        this.get = async (req, res) => {
            try {
                const users = await this.usersService.getAll();
                if (users.length > 0) {
                    const usersDao = users.map((user) => (0, class_transformer_1.plainToClass)(user_dao_1.UserDao, user));
                    return new success_response_1.SuccessResponse(res, HttpStatusCode_1.HttpStatusCode.OK, usersDao, 'Users list');
                }
                else {
                    return new error_response_1.ErrorResponse(res, HttpStatusCode_1.HttpStatusCode.NOT_FOUND, [], "No users found");
                }
            }
            catch (error) {
                return new error_response_1.ErrorResponse(res, HttpStatusCode_1.HttpStatusCode.INTERNAL_SERVER_ERROR, [], HttpStatusCode_1.HttpStatusCode.getMessage(HttpStatusCode_1.HttpStatusCode.INTERNAL_SERVER_ERROR));
            }
        };
        this.usersService = new users_service_1.UsersService();
    }
}
exports.UsersController = UsersController;
//# sourceMappingURL=users.controller.js.map