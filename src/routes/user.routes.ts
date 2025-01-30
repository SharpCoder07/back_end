import { Router, Request, Response, NextFunction } from "express";
import { UsersController } from "../controllers/users.controller";
import { checkPermission } from "../middlewares/check.permission";

const userRoutes = Router();
const usersController = new UsersController();

userRoutes.get('/', usersController.get);
userRoutes.post('/', usersController.store);
userRoutes.put('/:id', usersController.update);
userRoutes.get('/:id', usersController.getById);

export default userRoutes;
