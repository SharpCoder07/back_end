import { Request, Response } from "express";
import { UsersController } from "../../controllers/users.controller";
import { UsersService } from "../../services/users.service";
import { HttpStatusCode } from "../../utils/http.status.code";
import { NotFoundException } from "../../exceptions/errors/not.found.exception";

const controller =  new UsersController();
jest.mock("../../services/users.service");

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
});