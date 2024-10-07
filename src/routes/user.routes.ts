import { Router } from "express";
import { UsersController } from "../controllers/users.controller";

const userRoutes = Router();
const usersController = new UsersController();

userRoutes.get('/', usersController.get);

export default userRoutes;
