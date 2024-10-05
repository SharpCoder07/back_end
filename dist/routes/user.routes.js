"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const users_controller_1 = require("../controllers/users.controller");
const userRoutes = (0, express_1.Router)();
const usersController = new users_controller_1.UsersController();
userRoutes.get('/', usersController.get);
exports.default = userRoutes;
//# sourceMappingURL=user.routes.js.map