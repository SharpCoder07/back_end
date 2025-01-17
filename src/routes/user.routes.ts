import { Router, Request, Response, NextFunction } from "express";
import { UsersController } from "../controllers/users.controller";
import { checkPermission } from "../middlewares/check.permission";

const userRoutes = Router();
const usersController = new UsersController();

userRoutes.get('/', checkPermission('user', 'view'), usersController.get);
userRoutes.post('/', checkPermission('user', 'create'), usersController.store);
userRoutes.put('/:id', checkPermission('user', 'edit'), usersController.update);
userRoutes.get('/:id', checkPermission('user', 'read'), usersController.getById);

export default userRoutes;
