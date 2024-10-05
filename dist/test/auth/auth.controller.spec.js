"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const auth_service_1 = require("../../services/auth.service");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const register_dto_1 = require("../../dto/auth/register.dto");
const auth_controller_1 = require("../../controllers/auth/auth.controller");
const HttpStatusCode_1 = require("../../utils/HttpStatusCode");
const bad_request_exception_1 = require("../../exceptions/errors/bad.request.exception");
const login_dto_1 = require("../../dto/auth/login.dto");
const not_found_exception_1 = require("../../exceptions/errors/not.found.exception");
const controller = new auth_controller_1.AuthController();
jest.mock("../../services/auth.service");
describe("AuthController", () => {
    afterEach(() => {
        jest.resetAllMocks();
    });
    afterAll(() => {
        jest.restoreAllMocks();
    });
    beforeEach(() => {
        jest.clearAllMocks();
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
            const request = { body: payload };
            const response = {
                status: statusMock,
                json: jsonMock
            };
            const errors = await (0, class_validator_1.validate)((0, class_transformer_1.plainToClass)(register_dto_1.RegisterDto, request.body.data));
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
            const request = { body: payload };
            const response = {
                status: statusMock,
                json: jsonMock
            };
            const errors = await (0, class_validator_1.validate)((0, class_transformer_1.plainToClass)(register_dto_1.RegisterDto, request.body.data));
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
            const request = { body: payload };
            const response = {
                status: statusMock,
                json: jsonMock
            };
            const registerMock = auth_service_1.AuthService.prototype.register;
            registerMock.mockRejectedValue(new bad_request_exception_1.BadRequestException('Email already registered'));
            await controller.register(request, response);
            expect(auth_service_1.AuthService.prototype.register).toHaveBeenCalledTimes(1);
            expect(response.status).toHaveBeenCalledWith(HttpStatusCode_1.HttpStatusCode.BAD_REQUEST);
            expect(jsonMock).toHaveBeenCalledWith({
                success: false,
                data: [],
                message: 'Email already registered'
            });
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
            const request = { body: payload };
            const response = {
                status: statusMock,
                json: jsonMock
            };
            const registerMock = auth_service_1.AuthService.prototype.register;
            registerMock.mockRejectedValue(new bad_request_exception_1.BadRequestException(HttpStatusCode_1.HttpStatusCode.getMessage(HttpStatusCode_1.HttpStatusCode.BAD_REQUEST)));
            await controller.register(request, response);
            expect(auth_service_1.AuthService.prototype.register).toHaveBeenCalledTimes(1);
            expect(response.status).toHaveBeenCalledWith(HttpStatusCode_1.HttpStatusCode.BAD_REQUEST);
            expect(jsonMock).toHaveBeenCalledWith({
                success: false,
                data: [],
                message: HttpStatusCode_1.HttpStatusCode.getMessage(HttpStatusCode_1.HttpStatusCode.BAD_REQUEST)
            });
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
            const request = { body: payload };
            const response = {
                status: statusMock,
                json: jsonMock
            };
            auth_service_1.AuthService.prototype.register.mockResolvedValueOnce(user);
            await controller.register(request, response);
            expect(auth_service_1.AuthService.prototype.register).toHaveBeenCalledTimes(1);
            expect(response.status).toHaveBeenCalledWith(HttpStatusCode_1.HttpStatusCode.CREATED);
            expect(jsonMock).toHaveBeenCalledWith({
                success: true,
                data: user,
                message: 'User registration successful.'
            });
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
            const request = { body: payload };
            const response = {
                status: statusMock,
                json: jsonMock
            };
            (0, class_validator_1.validate)((0, class_transformer_1.plainToClass)(login_dto_1.LoginDto, payload));
            await controller.login(request, response);
            expect(response.status).toHaveBeenCalledWith(HttpStatusCode_1.HttpStatusCode.INTERNAL_SERVER_ERROR);
            expect(jsonMock).toHaveBeenCalledWith({
                success: false,
                data: [],
                errors: expect.any(Array),
                message: 'Fix the validation errors'
            });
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
            const request = { body: payload };
            const response = {
                status: statusMock,
                json: jsonMock
            };
            const registerMock = auth_service_1.AuthService.prototype.login;
            registerMock.mockRejectedValue(new not_found_exception_1.NotFoundException('User not found'));
            await controller.login(request, response);
            expect(auth_service_1.AuthService.prototype.login).toHaveBeenCalledTimes(1);
            expect(response.status).toHaveBeenCalledWith(HttpStatusCode_1.HttpStatusCode.NOT_FOUND);
            expect(jsonMock).toHaveBeenCalledWith({
                success: false,
                data: [],
                message: 'User not found'
            });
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
            const request = { body: payload };
            const response = {
                status: statusMock,
                json: jsonMock
            };
            const registerMock = auth_service_1.AuthService.prototype.login;
            registerMock.mockRejectedValue(new bad_request_exception_1.BadRequestException('Invalid credentials'));
            await controller.login(request, response);
            expect(auth_service_1.AuthService.prototype.login).toHaveBeenCalledTimes(1);
            expect(response.status).toHaveBeenCalledWith(HttpStatusCode_1.HttpStatusCode.BAD_REQUEST);
            expect(jsonMock).toHaveBeenCalledWith({
                success: false,
                data: [],
                message: 'Invalid credentials'
            });
        });
        test("should be login successfully", async () => {
            const user = [];
            const jsonMock = jest.fn();
            const statusMock = jest.fn().mockReturnThis();
            const payload = {
                "data": {
                    "email": "sanjay@wroffy.com",
                    "password": "qwaszx@123",
                }
            };
            const request = { body: payload };
            const response = {
                status: statusMock,
                json: jsonMock
            };
            const loginMock = auth_service_1.AuthService.prototype.login;
            loginMock.mockResolvedValueOnce(user);
            await controller.login(request, response);
            expect(auth_service_1.AuthService.prototype.login).toHaveBeenCalledTimes(1);
            expect(response.status).toHaveBeenCalledWith(HttpStatusCode_1.HttpStatusCode.OK);
            expect(jsonMock).toHaveBeenCalledWith({
                success: true,
                data: user,
                message: 'User logged in successfully.'
            });
        });
    });
});
//# sourceMappingURL=auth.controller.spec.js.map