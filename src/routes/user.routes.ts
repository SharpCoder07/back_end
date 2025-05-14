import { Router, Request, Response, NextFunction } from "express";
import { UsersController } from "../controllers/users.controller";
import { checkPermission } from "../middlewares/check.permission";

const userRoutes = Router();
const usersController = new UsersController();

userRoutes.get('/list', usersController.list);
userRoutes.get('/', checkPermission('user', 'read'), usersController.get);
userRoutes.post('/', checkPermission('user', 'write'), usersController.store);
userRoutes.put('/:id', checkPermission('user', 'edit'), usersController.update);
userRoutes.get('/:id', checkPermission('user', 'view'), usersController.getById);
userRoutes.post('/change-password', checkPermission('user', 'view'), usersController.changePassword);

export default userRoutes;
