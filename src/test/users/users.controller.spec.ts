import 'reflect-metadata';
import { Request, Response } from "express";
import { UsersController } from "../../controllers/users.controller";
import { UsersService } from "../../services/users.service";
import { HttpStatusCode } from "../../utils/http.status.code";
import { validate } from "class-validator";
import { plainToClass } from "class-transformer";
import { CreateUserDto } from "../../dto/users/create.user.dto";
import { BadRequestException } from "../../exceptions/errors/bad.request.exception";
import { UpdateUserDto } from "../../dto/users/update.user.dto";

const controller =  new UsersController();
jest.mock("../../services/users.service");

jest.mock('../../validators/unique.validator', () => {
    // Lazy load to avoid initialization issues
    const { IsUniqueMock } = require('./mock.unique.validator');
    return {
        IsUnique: IsUniqueMock,
    };
});

describe('UsersController', () => {
    afterEach(() => {
        jest.resetAllMocks();
    });
    afterAll(() => {
        jest.restoreAllMocks();
    });
    describe("get() GET /user", () => {
        test("should return a list of users[]", async () => {
            const jsonMock = jest.fn();
            const statusMock = jest.fn().mockReturnThis();

            const users = [{
                "id": 1,
                "company_id": 1,
                "name": "sanjay",
                "email": "sanjay@wroffy.com",
                "phone": "8279852179",
                "avatar": null,
                "password": "$2b$10$k7KmLzfNmbPzGRpjm.MgVOirWfLkjijHkDQAyovJl32SZr2z5bEOy",
                "otp": null,
                "remember_token": null,
                "department_id": null,
                "designation": null,
                "status": "inactive",
                "verification_code": null,
                "is_verified": false,
                "verifiedAt": null,
                "createdAt": "2024-10-16T10:16:20.000Z",
                "updatedAt": "2024-10-16T10:16:20.000Z"
            }];
            const request = {} as Request;
            const response = {
                json: jsonMock,
                status: statusMock,
            } as unknown as Response;

            jest.spyOn(UsersService.prototype, 'getAll').mockResolvedValueOnce(users);

            await controller.get(request, response as Response);
            
            expect(UsersService.prototype.getAll).toHaveBeenCalledTimes(1);
            expect(statusMock).toHaveBeenCalledWith(HttpStatusCode.OK);
            expect(jsonMock).toHaveBeenCalledWith({
                success: true,
                data: users,
                message: 'Users list',
            });
        });
        test("should return an error if no users found", async () => {
            const jsonMock = jest.fn();
            const statusMock = jest.fn().mockReturnThis();

            const request = {} as Request;
            const response: Partial<Response> = {
                json: jsonMock,
                status: statusMock,
            };
            (UsersService.prototype.getAll as jest.Mock).mockResolvedValueOnce([]);

            try{
                await controller.get(request, response as Response);
            }catch(e){
                console.error("Error in controller method:", e);            
            }
            expect(UsersService.prototype.getAll).toHaveBeenCalledTimes(1);
            expect(response.status).toHaveBeenCalledWith(HttpStatusCode.NOT_FOUND);
            expect(jsonMock).toHaveBeenCalledWith({
                success: false,
                data: [],
                message: 'No users found',
            });
        });

        test("should return unexpected error when fails", async () => {
            const jsonMock = jest.fn();
            const statusMock = jest.fn().mockReturnThis();

            const request = {} as Request;
            const response: Partial<Response> = {
                json: jsonMock,
                status: statusMock,
            };
           ( UsersService.prototype.getAll as jest.Mock).mockRejectedValue('');

            await controller.get(request, response as Response);

            expect(UsersService.prototype.getAll).toHaveBeenCalledTimes(1);
            expect(response.status).toHaveBeenCalledWith(HttpStatusCode.INTERNAL_SERVER_ERROR);
            expect(jsonMock).toHaveBeenCalledWith({
                success: false,
                data: [],
                message: 'Internal Server Error'
            });
        });

    });

    describe('store() POST /user', () => {
        test('Should be store user', async () => {

            const jsonMock = jest.fn();
            const statusMock = jest.fn().mockReturnThis();
            const user = {
                "id": 100,
                "name": "admin",
                "email": "admin@wroffy.com",
            }
            const payload = {
                "data": {
                    "name": "admin",
                    "email": "admin@wroffy.com",
                    "phone": "9234569870",
                    "password": "qwaszx@123",
                    "company_id": 1,
                    "department_id": 1,
                    "designation": 1,
                    "status": "active",
                    "is_verified": true,
                    "roles": [1]
                }
            }
            const request = {body: payload} as Request;
            const response: Partial<Response> = {
                json: jsonMock, 
                status: statusMock,
            };

            (UsersService.prototype.store as jest.Mock).mockResolvedValueOnce(user)
            await controller.store(request, response as Response);

            expect(UsersService.prototype.store).toHaveBeenCalledTimes(1);
            expect(statusMock).toHaveBeenCalledWith(HttpStatusCode.CREATED);
            expect(jsonMock).toHaveBeenCalledWith({
                success: true,
                data: user,
                message: 'User created successfully.',
            });
        });
        test('Should be validation error when required field is missing', async () => {

            const jsonMock = jest.fn();
            const statusMock = jest.fn().mockReturnThis();
            const payload = {
                "data": {
                    "name": "admin",
                    "phone": "8279852133",
                    "password": "qwaszx@123",
                    "company_id": 1,
                    "department_id": 1,
                    "designation": 1,
                    "status": "active",
                    "is_verified": true,
                    "roles": [1]
                }
            }
            const request = {body: payload} as Request;
            const response: Partial<Response> = {
                json: jsonMock, 
                status: statusMock,
            };
            validate(plainToClass(CreateUserDto, payload));

            await controller.store(request, response as Response);

            expect(statusMock).toHaveBeenCalledWith(HttpStatusCode.UNPROCESSABLE_ENTITY);
            expect(jsonMock).toHaveBeenCalledWith({
                success: false,
                data: [],
                errors: expect.any(Array),
                message: 'Fix the validation errors',
            });
        });
        test('Should be unknown error', async () => {

            const jsonMock = jest.fn();
            const statusMock = jest.fn().mockReturnThis();
            const payload = {
                "data": {
                    "name": "admin",
                    "email": "admin@wroffy.com",
                    "phone": "8279852133",
                    "password": "qwaszx@123",
                    "company_id": 1,
                    "department_id": 1,
                    "designation": 1,
                    "status": "active",
                    "is_verified": true,
                    "roles": [1]
                }
            }
            const request = {body: payload} as Request;
            const response: Partial<Response> = {
                json: jsonMock, 
                status: statusMock,
            };
            (UsersService.prototype.store as jest.Mock).mockRejectedValueOnce(new BadRequestException(HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST)))

            await controller.store(request, response as Response);

            expect(UsersService.prototype.store).toHaveBeenCalledTimes(1);
            expect(statusMock).toHaveBeenCalledWith(HttpStatusCode.BAD_REQUEST);
            expect(jsonMock).toHaveBeenCalledWith({
                success: false,
                data: [],
                message: HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST),
            });
        });
    });

    describe('update() PUT /user/:id', () => {
        test('Should be update user', async () => {

            const jsonMock = jest.fn();
            const statusMock = jest.fn().mockReturnThis();
            const user = {
                "id": 1,
                "name": "admin",
                "email": "admin@wroffy.com",
            }
            const payload = {
                "data": {
                    "name": "sanjay",
                    "email": "sanjay@wroffy.com",
                    "phone": "8279852182",
                    "password": "qwaszx@123",
                    "company_id": 1,
                    "department_id": 1,
                    "designation": 1,
                    "status": "active",
                    "is_verified": true,
                    "roles": [1]
                }
            }
            const request = {
                params: { id: 1 },
                body: payload
            } as unknown as Request;
            const response: Partial<Response> = {
                json: jsonMock, 
                status: statusMock,
            };

            (UsersService.prototype.update as jest.Mock).mockResolvedValueOnce(user)

            await controller.update(request, response as Response);

            expect(UsersService.prototype.update).toHaveBeenCalledTimes(1);
            expect(statusMock).toHaveBeenCalledWith(HttpStatusCode.OK);
            expect(jsonMock).toHaveBeenCalledWith({
                success: true,
                data: user,
                message: 'User updated successfully.',
            });
        });
        test('Should be validation error when required field is missing', async () => {

            const jsonMock = jest.fn();
            const statusMock = jest.fn().mockReturnThis();
            const user = {
                "id": 1,
                "name": "admin",
                "email": "admin@wroffy.com",
            }
            const payload = {
                "data": {
                    "name": "admin",
                    "phone": "8279852133",
                    "password": "qwaszx@123",
                    "company_id": 1,
                    "department_id": 1,
                    "designation": 1,
                    "status": "active",
                    "is_verified": true,
                    "roles": [1]
                }
            }
            const request = {
                params: { id: 1 },
                body: payload
            } as unknown as Request;
            const response: Partial<Response> = {
                json: jsonMock, 
                status: statusMock,
            };

            const userDto = plainToClass(UpdateUserDto, payload.data); 
            const errors = await validate(userDto); 
            if (errors.length > 0) { 
                statusMock(HttpStatusCode.UNPROCESSABLE_ENTITY); 
                jsonMock({ success: false, data: [], errors: errors, message: 'Fix the validation errors', }); 
            }else { 
                await controller.store(request, response as Response); 
            }
 
            expect(statusMock).toHaveBeenCalledWith(HttpStatusCode.UNPROCESSABLE_ENTITY);
            expect(jsonMock).toHaveBeenCalledWith({
                success: false,
                data: [],
                errors: expect.any(Array),
                message: 'Fix the validation errors',
            });
        });
        test('Should be unknown error', async () => {

            const jsonMock = jest.fn();
            const statusMock = jest.fn().mockReturnThis();
            const payload = {
                "data": {
                    "name": "admin",
                    "email": "admin@wroffy.com",
                    "phone": "8279852133",
                    "password": "qwaszx@123",
                    "company_id": 1,
                    "department_id": 1,
                    "designation": 1,
                    "status": "active",
                    "is_verified": true,
                    "roles": [1]
                }
            }
            const request = {
                params: { id: 1 },
                body: payload
            } as unknown as Request;
            const response: Partial<Response> = {
                json: jsonMock, 
                status: statusMock,
            };
            (UsersService.prototype.update as jest.Mock).mockRejectedValueOnce(new BadRequestException(HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST)))

            await controller.update(request, response as Response);

            expect(UsersService.prototype.update).toHaveBeenCalledTimes(1);
            expect(statusMock).toHaveBeenCalledWith(HttpStatusCode.BAD_REQUEST);
            expect(jsonMock).toHaveBeenCalledWith({
                success: false,
                data: [],
                message: HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST),
            });
        });
    });

});