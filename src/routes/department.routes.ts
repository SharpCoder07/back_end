import { Router } from "express";
import { DepartmentsController } from "../controllers/departments.controller"
import { DepartmentService } from "../services/department.service";
import { DepartmentRepository } from "../repositories/department.repository";

const departmentRoutes = Router();
const departmentRepository = new DepartmentRepository();
const departmentService = new DepartmentService(departmentRepository);
const departmentsController  = new DepartmentsController(departmentService);

departmentRoutes.get('/department', departmentsController.index.bind(departmentsController));
departmentRoutes.get('/department/:id', departmentsController.show.bind(departmentsController));
departmentRoutes.post('/department', departmentsController.create.bind(departmentsController));
departmentRoutes.put('/department/:id', departmentsController.update.bind(departmentsController));
departmentRoutes.delete('/department/:id', departmentsController.delete.bind(departmentsController));
departmentRoutes.post('/department-table', departmentsController.departmentTable.bind(departmentsController));
departmentRoutes.get('/department-list', departmentsController.departmentList.bind(departmentsController));

export default departmentRoutes;