import { ErrorResponse } from "../responses/error.response";
import { SuccessResponse } from "../responses/success.response";
import { UsersService } from "../services/users.service";
import { Request, Response } from 'express';
import { HttpStatusCode } from "../utils/http.status.code";
import { plainToClass } from "class-transformer";
import { UserDao } from "../dao/user.dao";

export class UsersController {
    private readonly usersService!: UsersService;

    constructor() {
        this.usersService = new UsersService();
    }

    public get = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            console.log("user_id = " + req.user.id);
            const users = await this.usersService.getAll();
            if (users.length > 0) {
                const usersDao = users.map((user: { get: (arg0: { plain: boolean; }) => any; }) => plainToClass(UserDao, user.get({plain: true})));
                return new SuccessResponse(res, HttpStatusCode.OK, usersDao, 'Users list');
            } else {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No users found");
            }
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], HttpStatusCode.getMessage(HttpStatusCode.INTERNAL_SERVER_ERROR));
        }
    }
}