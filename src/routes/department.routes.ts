import { Router } from "express";
import { DepartmentsController } from "../controllers/departments.controller"
import { DepartmentService } from "../services/department.service";
import { DepartmentRepository } from "../repositories/department.repository";
import { CheckJwt } from '../middlewares/checkjwt';

const departmentRoutes = Router();
const departmentRepository = new DepartmentRepository();
const departmentService = new DepartmentService(departmentRepository);
const departmentsController  = new DepartmentsController(departmentService);

departmentRoutes.get('/department', CheckJwt.check, departmentsController.index.bind(departmentsController));
departmentRoutes.get('/department/:id', CheckJwt.check, departmentsController.show.bind(departmentsController));
departmentRoutes.post('/department', CheckJwt.check, departmentsController.create.bind(departmentsController));
departmentRoutes.put('/department/:id', CheckJwt.check, departmentsController.update.bind(departmentsController));
departmentRoutes.delete('/department/:id', CheckJwt.check, departmentsController.delete.bind(departmentsController));
departmentRoutes.get('/department-list', CheckJwt.check, departmentsController.departmentList.bind(departmentsController));

export default departmentRoutes;