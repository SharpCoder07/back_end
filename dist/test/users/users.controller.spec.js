"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const users_controller_1 = require("../../controllers/users.controller");
const users_service_1 = require("../../services/users.service");
const HttpStatusCode_1 = require("../../utils/HttpStatusCode");
const controller = new users_controller_1.UsersController();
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
                    "status": "inactive",
                    "is_verified": false,
                    "createdAt": "2024-10-04T10:54:59.000Z",
                    "updatedAt": "2024-10-04T10:54:59.000Z"
                }];
            const request = {};
            const response = {
                json: jsonMock,
                status: statusMock,
            };
            users_service_1.UsersService.prototype.getAll.mockResolvedValueOnce(users);
            try {
                await controller.get(request, response);
            }
            catch (e) {
                console.error("Error in controller method:", e);
            }
            expect(users_service_1.UsersService.prototype.getAll).toHaveBeenCalledTimes(1);
            expect(response.status).toHaveBeenCalledWith(HttpStatusCode_1.HttpStatusCode.OK);
            expect(jsonMock).toHaveBeenCalledWith({
                success: true,
                data: users,
                message: 'Users list',
            });
        });
        test("should return an error if no users found", async () => {
            const jsonMock = jest.fn();
            const statusMock = jest.fn().mockReturnThis();
            const request = {};
            const response = {
                json: jsonMock,
                status: statusMock,
            };
            users_service_1.UsersService.prototype.getAll.mockResolvedValueOnce([]);
            try {
                await controller.get(request, response);
            }
            catch (e) {
                console.error("Error in controller method:", e);
            }
            expect(users_service_1.UsersService.prototype.getAll).toHaveBeenCalledTimes(1);
            expect(response.status).toHaveBeenCalledWith(HttpStatusCode_1.HttpStatusCode.NOT_FOUND);
            expect(jsonMock).toHaveBeenCalledWith({
                success: false,
                data: [],
                message: 'No users found',
            });
        });
        test("should return unexpected error when fails", async () => {
            const jsonMock = jest.fn();
            const statusMock = jest.fn().mockReturnThis();
            const request = {};
            const response = {
                json: jsonMock,
                status: statusMock,
            };
            users_service_1.UsersService.prototype.getAll.mockRejectedValue(new Error(HttpStatusCode_1.HttpStatusCode.getMessage(HttpStatusCode_1.HttpStatusCode.INTERNAL_SERVER_ERROR)));
            try {
                await controller.get(request, response);
            }
            catch (e) {
                console.error("Error in controller method:", e);
            }
            expect(users_service_1.UsersService.prototype.getAll).toHaveBeenCalledTimes(1);
            expect(response.status).toHaveBeenCalledWith(HttpStatusCode_1.HttpStatusCode.INTERNAL_SERVER_ERROR);
            expect(jsonMock).toHaveBeenCalledWith({
                success: false,
                data: [],
                message: 'Internal Server Error'
            });
        });
    });
});
//# sourceMappingURL=users.controller.spec.js.map