import { Router } from "express";
import { UsersController } from "../controllers/users.controller";
import { CheckJwt } from "../middlewares/checkjwt";

const userRoutes = Router();
const usersController = new UsersController();

userRoutes.get('/', CheckJwt.check, usersController.get);

export default userRoutes;
