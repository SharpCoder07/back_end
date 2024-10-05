"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = require("../controllers/auth/auth.controller");
const checkjwt_1 = require("../middlewares/checkjwt");
const authRoutes = (0, express_1.Router)();
const authController = new auth_controller_1.AuthController();
authRoutes.post('/register', authController.register);
authRoutes.post('/login', authController.login);
authRoutes.post('/refresh-token', checkjwt_1.CheckJwt.check, authController.refreshToken);
exports.default = authRoutes;
//# sourceMappingURL=auth.routes.js.map