import { Router } from "express";
import { DepartmentsController } from "../controllers/departments.controller"
import { CheckJwt } from '../middlewares/check.jwt';
import { checkPermission } from "../middlewares/check.permission";

const departmentRoutes = Router();
const departmentsController  = new DepartmentsController();

departmentRoutes.get('/', checkPermission('department', 'read'), departmentsController.index.bind(departmentsController));
departmentRoutes.get('/:id', checkPermission('department', 'view'), departmentsController.show.bind(departmentsController));
departmentRoutes.post('/', checkPermission('department', 'write'), departmentsController.create.bind(departmentsController));
departmentRoutes.put('/:id', checkPermission('department', 'edit'), departmentsController.update.bind(departmentsController));
departmentRoutes.delete('/:id', checkPermission('department', 'delete'), departmentsController.delete.bind(departmentsController));
departmentRoutes.get('/list', checkPermission('department', 'read'), departmentsController.departmentList.bind(departmentsController));

export default departmentRoutes;