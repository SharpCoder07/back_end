import "reflect-metadata";

import { Request, Response } from "express";
import { AuthService } from "../../services/auth.service";
import { validate } from "class-validator";
import { plainToClass } from "class-transformer";
import { RegisterDto } from "../../dto/auth/register.dto";
import { AuthController } from "../../controllers/auth/auth.controller";
import { HttpStatusCode } from "../../utils/http.status.code";
import { BadRequestException } from "../../exceptions/errors/bad.request.exception";
import { LoginDto } from "../../dto/auth/login.dto";
import { NotFoundException } from "../../exceptions/errors/not.found.exception";
import database from "../../config/database";
import User from "../../models/user";

const controller = new AuthController();

jest.mock("../../services/auth.service");

describe("AuthController", () => {
    afterEach(() => {
        jest.resetAllMocks();
    })
    afterAll(async () => {
        jest.restoreAllMocks();
        await database.close();
    })
    beforeEach(() => {
        jest.clearAllMocks(); 
    });
    beforeAll(async () => {
        await database.authenticate();
    });
    describe("register POST /register", () => {
        test("should be a validation error if required field is missing", async () => {
            const jsonMock = jest.fn();
            const statusMock = jest.fn().mockReturnThis();
            const payload = {
                "data": {
                    "name": "sanjay",
                    "phone": "8279852179",
                    "password": "qwaszx@123",
                    "company_id": 1
                }
            };
            const request: Partial<Request> = { body: payload } as Request;
            const response: Partial<Response> = {
                status: statusMock,
                json: jsonMock
            };
            const errors = await validate(plainToClass(RegisterDto, request.body.data));
            expect(errors.length).toBeGreaterThan(0);
        });
        test("should return a success response on valid inputs", async () => {
            const jsonMock = jest.fn();
            const statusMock = jest.fn().mockReturnThis();
            const payload = {
                "data": {
                    "name": "sanjay",
                    "email": "sanjay@wroffy.com",
                    "phone": "8279852179",
                    "password": "qwaszx@123",
                    "company_id": 1
                }
            };
            const request: Partial<Request> = { body: payload } as Request;
            const response: Partial<Response> = {
                status: statusMock,
                json: jsonMock
            };
            const errors = await validate(plainToClass(RegisterDto, request.body.data));
            expect(errors.length).toBe(0);
        });

        test("should be an email already exist error if email is already registered", async () => {
            const jsonMock = jest.fn();
            const statusMock = jest.fn().mockReturnThis();
            const payload = {
                "data": {
                    "name": "sanjay",
                    "email": "sanjay@wroffy.com",
                    "phone": "8279852179",
                    "password": "qwaszx@123",
                    "company_id": 1
                }
            };
            const request = { body: payload } as Request;
            const response: Partial<Response> = {
                status: statusMock,
                json: jsonMock
            };

            const registerMock = AuthService.prototype.register as jest.Mock;
            registerMock.mockRejectedValue(new BadRequestException('Email already registered'));

            await controller.register(request, response as Response);

            expect(AuthService.prototype.register).toHaveBeenCalledTimes(1);
            expect(response.status).toHaveBeenCalledWith(HttpStatusCode.BAD_REQUEST);
            expect(jsonMock).toHaveBeenCalledWith({
                success: false,
                data: [],
                message: 'Email already registered'
            })
        });
        test("should be an error bad request if unknown error occurs", async () => {
            const jsonMock = jest.fn();
            const statusMock = jest.fn().mockReturnThis();
            const payload = {
                "data": {
                    "name": "sanjay",
                    "email": "sanjay@wroffy.com",
                    "phone": "8279852179",
                    "password": "qwaszx@123",
                    "company_id": 1
                }
            };
            const request = { body: payload } as Request;
            const response: Partial<Response> = {
                status: statusMock,
                json: jsonMock
            };

            const registerMock = AuthService.prototype.register as jest.Mock;
            registerMock.mockRejectedValue(new BadRequestException(HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST)));

            await controller.register(request, response as Response);

            expect(AuthService.prototype.register).toHaveBeenCalledTimes(1);
            expect(response.status).toHaveBeenCalledWith(HttpStatusCode.BAD_REQUEST);
            expect(jsonMock).toHaveBeenCalledWith({
                success: false,
                data: [],
                message: HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST)
            })
        });

        test("should be register successfully", async () => {
            const user = { id: 1, name: 'sanjay', email: 'sanjay@wroffy.com' };
            const jsonMock = jest.fn();
            const statusMock = jest.fn().mockReturnThis();
            const payload = {
                "data": {
                    "name": "sanjay",
                    "email": "sanjay@wroffy.com",
                    "phone": "8279852179",
                    "password": "qwaszx@123",
                    "company_id": 1
                }
            };
            const request = { body: payload } as Request;
            const response: Partial<Response> = {
                status: statusMock,
                json: jsonMock
            };

            (AuthService.prototype.register as jest.Mock).mockResolvedValueOnce(user);

            await controller.register(request, response as Response);

            expect(AuthService.prototype.register).toHaveBeenCalledTimes(1);
            expect(response.status).toHaveBeenCalledWith(HttpStatusCode.CREATED);
            expect(jsonMock).toHaveBeenCalledWith({
                success: true,
                data: user,
                message: 'User registration successful.'
            })
        });
    });

    describe("login POST /login", () => {
        test("should be a validation error if required field is missing", async () => {
            const jsonMock = jest.fn();
            const statusMock = jest.fn().mockReturnThis();
            const payload = {
                "data": {
                    "password": "qwaszx@123",
                }
            };
            const request = { body: payload } as Request;
            const response: Partial<Response> = {
                status: statusMock,
                json: jsonMock
            };
            validate(plainToClass(LoginDto, payload));

            await controller.login(request, response as Response)

            expect(response.status).toHaveBeenCalledWith(HttpStatusCode.UNPROCESSABLE_ENTITY);
            expect(jsonMock).toHaveBeenCalledWith({
                success: false,
                data: [],
                errors: expect.any(Array),
                message: 'Fix the validation errors'
            })
        });
        test("should be an user not found error if user not exist", async () => {
            const jsonMock = jest.fn();
            const statusMock = jest.fn().mockReturnThis();
            const payload = {
                "data": {
                    "email": "sanjay@wroffy.com",
                    "password": "qwaszx@123",
                }
            };
            const request = { body: payload } as Request;
            const response: Partial<Response> = {
                status: statusMock,
                json: jsonMock
            };

            const registerMock = AuthService.prototype.login as jest.Mock;
            registerMock.mockRejectedValue(new NotFoundException('User not found'));

            await controller.login(request, response as Response);

            expect(AuthService.prototype.login).toHaveBeenCalledTimes(1);
            expect(response.status).toHaveBeenCalledWith(HttpStatusCode.NOT_FOUND);
            expect(jsonMock).toHaveBeenCalledWith({
                success: false,
                data: [],
                message: 'User not found'
            })
        });
        test("should be an invalid credential error if credentials does not match", async () => {
            const jsonMock = jest.fn();
            const statusMock = jest.fn().mockReturnThis();
            const payload = {
                "data": {
                    "email": "sanjay@wroffy.com",
                    "password": "qwasz@123",
                }
            };
            const request = { body: payload } as Request;
            const response: Partial<Response> = {
                status: statusMock,
                json: jsonMock
            };

            const registerMock = AuthService.prototype.login as jest.Mock;
            registerMock.mockRejectedValue(new BadRequestException('Invalid credentials'));

            await controller.login(request, response as Response);

            expect(AuthService.prototype.login).toHaveBeenCalledTimes(1);
            expect(response.status).toHaveBeenCalledWith(HttpStatusCode.BAD_REQUEST);
            expect(jsonMock).toHaveBeenCalledWith({
                success: false,
                data: [],
                message: 'Invalid credentials'
            })
        });

        test("should be login successfully", async () => {
            const user: Array<any> = [];
            const jsonMock = jest.fn();
            const statusMock = jest.fn().mockReturnThis();
            const payload = {
                "data": {
                    "email": "sanjay@wroffy.com",
                    "password": "qwaszx@123",
                }
            };
            const request = { body: payload } as Request;
            const response: Partial<Response> = {
                status: statusMock,
                json: jsonMock
            };

            const loginMock = AuthService.prototype.login as jest.Mock;
            loginMock.mockResolvedValueOnce(user);

            await controller.login(request, response as Response);

            expect(AuthService.prototype.login).toHaveBeenCalledTimes(1);
            expect(response.status).toHaveBeenCalledWith(HttpStatusCode.OK);
            expect(jsonMock).toHaveBeenCalledWith({
                success: true,
                data: user,
                message: 'User logged in successfully.'
            })
        });


    });
});