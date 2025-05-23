import { Router } from "express";
import { AuthController } from "../controllers/auth/auth.controller";
import { CheckJwt } from "../middlewares/check.jwt";

const authRoutes = Router();
const authController = new AuthController()

authRoutes.post('/register', authController.register);
authRoutes.post('/login', authController.login);
authRoutes.post('/refresh-token', authController.refreshToken);
authRoutes.post('/request-password-reset', authController.requestPasswordReset);
authRoutes.post('/reset-password', authController.resetPasswordWithToken);
authRoutes.get('/user/:id', authController.getUserDetails);

export default authRoutes;
