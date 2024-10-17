import { Request, Response } from "express";
import { RolesController } from "../../controllers/roles.controller";
import { RolesService } from "../../services/roles.service";
import { HttpStatusCode } from "../../utils/http.status.code";
import { NotFoundException } from "../../exceptions/errors/not.found.exception";
import { error } from "console";
import { validate } from "class-validator";
import { plainToClass } from "class-transformer";
import { CreateRoleDto } from "../../dto/roles/create.role.dto";
import { BadRequestException } from "../../exceptions/errors/bad.request.exception";
import { UpdateRoleDto } from "../../dto/roles/update.role.dto";

const controller =  new RolesController();
jest.mock('../../services/roles.service');

describe('RolesController', () => { 
    afterEach(() => {
        jest.resetAllMocks();
    });
    afterAll(() => {
        jest.restoreAllMocks();
    });
    describe('get() GET /role', () => {
        test('Should be return role[] list', async () => {

            const jsonMock = jest.fn();
            const statusMock = jest.fn().mockReturnThis();
            const roles = [
                {
                    "id": 1,
                    "label": "Administrator",
                    "name": "admin",
                    "createdAt": "2024-10-15T12:50:00.000Z",
                    "updatedAt": "2024-10-15T12:50:00.000Z"
                }
            ];
            const request = {} as Request;
            const response: Partial<Response> = {
                json: jsonMock, 
                status: statusMock,
            };

            (RolesService.prototype.getAll as jest.Mock).mockResolvedValue(roles)

            await controller.get(request, response as Response);

            expect(RolesService.prototype.getAll).toHaveBeenCalledTimes(1);
            expect(statusMock).toHaveBeenCalledWith(HttpStatusCode.OK);
            expect(jsonMock).toHaveBeenCalledWith({
                success: true,
                data: roles,
                message: 'Role list',
            });
        });
        test('Should be return no roles found error', async () => {

            const jsonMock = jest.fn();
            const statusMock = jest.fn().mockReturnThis();
            const roles = [{}];
            const request = {} as Request;
            const response: Partial<Response> = {
                json: jsonMock, 
                status: statusMock,
            };

            (RolesService.prototype.getAll as jest.Mock).mockResolvedValue([])

            await controller.get(request, response as Response);

            expect(RolesService.prototype.getAll).toHaveBeenCalledTimes(1);
            expect(statusMock).toHaveBeenCalledWith(HttpStatusCode.NOT_FOUND);
            expect(jsonMock).toHaveBeenCalledWith({
                success: false,
                data: [],
                message: 'No roles found',
            });
        });
    });

    describe('store() POST /role', () => {
        test('Should be store role', async () => {

            const jsonMock = jest.fn();
            const statusMock = jest.fn().mockReturnThis();
            const role = {
                "id": 1,
                "name": "admin",
                "label": "Administrator",
            }
            const payload = {
                    "data": {
                        "name": "admin",
                        "label": "Administrator"
                    }
                }
            const request = {body: payload} as Request;
            const response: Partial<Response> = {
                json: jsonMock, 
                status: statusMock,
            };

            (RolesService.prototype.store as jest.Mock).mockResolvedValueOnce(role)

            await controller.store(request, response as Response);

            expect(RolesService.prototype.store).toHaveBeenCalledTimes(1);
            expect(statusMock).toHaveBeenCalledWith(HttpStatusCode.CREATED);
            expect(jsonMock).toHaveBeenCalledWith({
                success: true,
                data: role,
                message: 'Role created.',
            });
        });
        test('Should be validation error when required field is missing', async () => {

            const jsonMock = jest.fn();
            const statusMock = jest.fn().mockReturnThis();
            const role = {
                "id": 1,
                "name": "admin",
                "label": "Administrator",
            }
            const payload = {
                    "data": {
                        "label": "Administrator"
                    }
                }
            const request = {body: payload} as Request;
            const response: Partial<Response> = {
                json: jsonMock, 
                status: statusMock,
            };
            validate(plainToClass(CreateRoleDto, payload));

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
            const role = {
                "id": 1,
                "name": "admin",
                "label": "Administrator",
            }
            const payload = {
                    "data": {
                        "name": "admin",
                        "label": "Administrator"
                    }
                }
            const request = {body: payload} as Request;
            const response: Partial<Response> = {
                json: jsonMock, 
                status: statusMock,
            };
            (RolesService.prototype.store as jest.Mock).mockRejectedValueOnce(new BadRequestException(HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST)))

            await controller.store(request, response as Response);

            expect(RolesService.prototype.store).toHaveBeenCalledTimes(1);
            expect(statusMock).toHaveBeenCalledWith(HttpStatusCode.BAD_REQUEST);
            expect(jsonMock).toHaveBeenCalledWith({
                success: false,
                data: [],
                message: HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST),
            });
        });
    });

    describe('update() PUT /role/:id', () => {
        test('Should be update role', async () => {

            const jsonMock = jest.fn();
            const statusMock = jest.fn().mockReturnThis();
            const role = {
                "id": 1,
                "name": "admin",
                "label": "Administrator role",
            }
            const payload = {
                    "data": {
                        "name": "admin",
                        "label": "Administrator role"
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

            (RolesService.prototype.update as jest.Mock).mockResolvedValueOnce(role)

            await controller.update(request, response as Response);

            expect(RolesService.prototype.update).toHaveBeenCalledTimes(1);
            expect(statusMock).toHaveBeenCalledWith(HttpStatusCode.OK);
            expect(jsonMock).toHaveBeenCalledWith({
                success: true,
                data: role,
                message: 'Role updated.',
            });
        });
        test('Should be validation error when required field is missing', async () => {

            const jsonMock = jest.fn();
            const statusMock = jest.fn().mockReturnThis();
            const role = {
                "id": 1,
                "name": "admin",
                "label": "Administrator",
            }
            const payload = {
                    "data": {
                        "label": "Administrator"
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
            validate(plainToClass(UpdateRoleDto, payload));

            await controller.update(request, response as Response);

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
            const role = {
                "id": 1,
                "name": "admin",
                "label": "Administrator",
            }
            const payload = {
                    "data": {
                        "name": "admin",
                        "label": "Administrator"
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
            (RolesService.prototype.update as jest.Mock).mockRejectedValueOnce(new BadRequestException(HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST)))

            await controller.update(request, response as Response);

            expect(RolesService.prototype.update).toHaveBeenCalledTimes(1);
            expect(statusMock).toHaveBeenCalledWith(HttpStatusCode.BAD_REQUEST);
            expect(jsonMock).toHaveBeenCalledWith({
                success: false,
                data: [],
                message: HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST),
            });
        });
    });
 });