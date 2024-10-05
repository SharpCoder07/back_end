import { Router } from "express";
import { AuthController } from "../controllers/auth/auth.controller";
import { CheckJwt } from "../middlewares/checkjwt";

const authRoutes = Router();
const authController = new AuthController()

authRoutes.post('/register', authController.register);
authRoutes.post('/login', authController.login);
authRoutes.post('/refresh-token', CheckJwt.check, authController.refreshToken);

export default authRoutes;
