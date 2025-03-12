// import { Request, Response } from "express";
// import { PermissionsController } from "../../controllers/permissions.controller";
// import { PermissionService } from "../../services/permission.service";
// import { HttpStatusCode } from "../../utils/http.status.code";
// import { NotFoundException } from "../../exceptions/errors/not.found.exception";
// import { validate } from "class-validator";
// import { plainToClass } from "class-transformer";
// import { CreatePermissionDto } from "../../dto/permissions/create.permission.dto";
// import { BadRequestException } from "../../exceptions/errors/bad.request.exception";
// import { UpdatePermissionDto } from "../../dto/permissions/update.permission.dto";

// const controller =  new PermissionsController();
// jest.mock('../../services/permission.service');

// describe('PermissionsController', () => { 
//     afterEach(() => {
//         jest.resetAllMocks();
//     });
//     afterAll(() => {
//         jest.restoreAllMocks();
//     });
//     describe('get() GET /permission', () => {
//         test('Should be return permission[] list', async () => {

//             const jsonMock = jest.fn();
//             const statusMock = jest.fn().mockReturnThis();
//             const permissions = [
//                 {
//                     "id": 1,
//                     "name": "write",
//                     "module": "lead",
//                 }
//             ];
//             const request = {} as Request;
//             const response: Partial<Response> = {
//                 json: jsonMock, 
//                 status: statusMock,
//             };

//             (PermissionService.prototype.getAll as jest.Mock).mockResolvedValue(permissions)

//             await controller.get(request, response as Response);

//             expect(PermissionService.prototype.getAll).toHaveBeenCalledTimes(1);
//             expect(statusMock).toHaveBeenCalledWith(HttpStatusCode.OK);
//             expect(jsonMock).toHaveBeenCalledWith({
//                 success: true,
//                 data: permissions,
//                 message: 'Permission list',
//             });
//         });
//     });

//     describe('store() POST /permission', () => {
//         test('Should be store permission', async () => {

//             const jsonMock = jest.fn();
//             const statusMock = jest.fn().mockReturnThis();
//             const permission = {
//                 "id": 1,
//                 "name": "write",
//                 "module": "lead",
//             }
//             const payload = {
//                 "data": {
//                     "id": 1,
//                     "name": "write",
//                     "module": "lead",
//                 }
//             }
//             const request = {body: payload} as Request;
//             const response: Partial<Response> = {
//                 json: jsonMock, 
//                 status: statusMock,
//             };

//             (PermissionService.prototype.store as jest.Mock).mockResolvedValueOnce(permission)

//             await controller.store(request, response as Response);

//             expect(PermissionService.prototype.store).toHaveBeenCalledTimes(1);
//             expect(statusMock).toHaveBeenCalledWith(HttpStatusCode.CREATED);
//             expect(jsonMock).toHaveBeenCalledWith({
//                 success: true,
//                 data: permission,
//                 message: 'Permission created successfully.',
//             });
//         });
//         test('Should be validation error when required field is missing', async () => {

//             const jsonMock = jest.fn();
//             const statusMock = jest.fn().mockReturnThis();
//             const permission = {
//                 "id": 1,
//                 "name": "write",
//                 "module": "lead",
//             }
//             const payload = {
//                 "data": {
//                     "id": 1,
//                     "module": "lead",
//                 }
//             }
//             const request = {body: payload} as Request;
//             const response: Partial<Response> = {
//                 json: jsonMock, 
//                 status: statusMock,
//             };
//             validate(plainToClass(CreatePermissionDto, payload));

//             await controller.store(request, response as Response);

//             expect(statusMock).toHaveBeenCalledWith(HttpStatusCode.UNPROCESSABLE_ENTITY);
//             expect(jsonMock).toHaveBeenCalledWith({
//                 success: false,
//                 data: [],
//                 errors: expect.any(Array),
//                 message: 'Fix the validation errors',
//             });
//         });
//         test('Should be unknown error', async () => {

//             const jsonMock = jest.fn();
//             const statusMock = jest.fn().mockReturnThis();
//             const permission = {
//                 "id": 1,
//                 "name": "write",
//                 "module": "lead",
//             }
//             const payload = {
//                 "data": {
//                     "id": 1,
//                     "name": "write",
//                     "module": "lead",
//                 }
//             }
//             const request = {body: payload} as Request;
//             const response: Partial<Response> = {
//                 json: jsonMock, 
//                 status: statusMock,
//             };
//             (PermissionService.prototype.store as jest.Mock).mockRejectedValueOnce(new BadRequestException(HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST)))

//             await controller.store(request, response as Response);

//             expect(PermissionService.prototype.store).toHaveBeenCalledTimes(1);
//             expect(statusMock).toHaveBeenCalledWith(HttpStatusCode.BAD_REQUEST);
//             expect(jsonMock).toHaveBeenCalledWith({
//                 success: false,
//                 data: [],
//                 message: HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST),
//             });
//         });
//     });

//     describe('update() PUT /permission/:id', () => {
//         test('Should be update permission', async () => {

//             const jsonMock = jest.fn();
//             const statusMock = jest.fn().mockReturnThis();
//             const permission = {
//                 "id": 1,
//                 "name": "write",
//                 "module": "lead",
//             }
//             const payload = {
//                 "data": {
//                     "id": 1,
//                     "name": "write",
//                     "module": "lead",
//                 }
//             }
//             const request = {
//                 params: { id: 1 },
//                 body: payload
//             } as unknown as Request;
//             const response: Partial<Response> = {
//                 json: jsonMock, 
//                 status: statusMock,
//             };

//             (PermissionService.prototype.update as jest.Mock).mockResolvedValueOnce(permission)

//             await controller.update(request, response as Response);

//             expect(PermissionService.prototype.update).toHaveBeenCalledTimes(1);
//             expect(statusMock).toHaveBeenCalledWith(HttpStatusCode.OK);
//             expect(jsonMock).toHaveBeenCalledWith({
//                 success: true,
//                 data: permission,
//                 message: 'Permission updated successfully.',
//             });
//         });
//         test('Should be validation error when required field is missing', async () => {

//             const jsonMock = jest.fn();
//             const statusMock = jest.fn().mockReturnThis();
//             const permission = {
//                 "id": 1,
//                 "name": "write",
//                 "module": "lead",
//             }
//             const payload = {
//                 "data": {
//                     "id": 1,
//                     "module": "lead",
//                 }
//             }
//             const request = {
//                 params: { id: 1 },
//                 body: payload
//             } as unknown as Request;
//             const response: Partial<Response> = {
//                 json: jsonMock, 
//                 status: statusMock,
//             };
//             validate(plainToClass(UpdatePermissionDto, payload));

//             await controller.update(request, response as Response);

//             expect(statusMock).toHaveBeenCalledWith(HttpStatusCode.UNPROCESSABLE_ENTITY);
//             expect(jsonMock).toHaveBeenCalledWith({
//                 success: false,
//                 data: [],
//                 errors: expect.any(Array),
//                 message: 'Fix the validation errors',
//             });
//         });
//         test('Should be unknown error', async () => {

//             const jsonMock = jest.fn();
//             const statusMock = jest.fn().mockReturnThis();
//             const permission = {
//                 "id": 1,
//                 "name": "write",
//                 "module": "lead",
//             }
//             const payload = {
//                 "data": {
//                     "id": 1,
//                     "name": "write",
//                     "module": "lead",
//                 }
//             }
//             const request = {
//                 params: { id: 1 },
//                 body: payload
//             } as unknown as Request;
//             const response: Partial<Response> = {
//                 json: jsonMock, 
//                 status: statusMock,
//             };
//             (PermissionService.prototype.update as jest.Mock).mockRejectedValueOnce(new BadRequestException(HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST)))

//             await controller.update(request, response as Response);

//             expect(PermissionService.prototype.update).toHaveBeenCalledTimes(1);
//             expect(statusMock).toHaveBeenCalledWith(HttpStatusCode.BAD_REQUEST);
//             expect(jsonMock).toHaveBeenCalledWith({
//                 success: false,
//                 data: [],
//                 message: HttpStatusCode.getMessage(HttpStatusCode.BAD_REQUEST),
//             });
//         });
//     });
//  });