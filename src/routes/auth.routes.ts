import { Router } from "express";
import { AuthController } from "../controllers/auth/auth.controller";
import { CheckJwt } from "../middlewares/check.jwt";

const authRoutes = Router();
const authController = new AuthController()

authRoutes.post('/register', authController.register);
authRoutes.post('/login', authController.login);
authRoutes.post('/refresh-token', authController.refreshToken);

export default authRoutes;
