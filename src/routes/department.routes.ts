import { Router } from "express";
import { DepartmentsController } from "../controllers/departments.controller"
import { CheckJwt } from '../middlewares/check.jwt';

const departmentRoutes = Router();
const departmentsController  = new DepartmentsController();

departmentRoutes.get('/department', departmentsController.index.bind(departmentsController));
departmentRoutes.get('/department/:id', departmentsController.show.bind(departmentsController));
departmentRoutes.post('/department', departmentsController.create.bind(departmentsController));
departmentRoutes.put('/department/:id', departmentsController.update.bind(departmentsController));
departmentRoutes.delete('/department/:id', departmentsController.delete.bind(departmentsController));
departmentRoutes.get('/department-list', departmentsController.departmentList.bind(departmentsController));

export default departmentRoutes;