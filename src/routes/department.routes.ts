import { Router } from "express";
import { DepartmentController } from "../controllers/department.controller"
import { DepartmentService } from "../services/department.service";
import { DepartmentRepository } from "../repositories/department.repository";

const departmentRoutes = Router();
const departmentRepository = new DepartmentRepository();
const departmentService = new DepartmentService(departmentRepository);
const departmentController  = new DepartmentController(departmentService);

departmentRoutes.get('/department', departmentController.index.bind(departmentController));
departmentRoutes.get('/department/:id', departmentController.show.bind(departmentController));
departmentRoutes.post('/department', departmentController.create.bind(departmentController));
departmentRoutes.put('/department/:id', departmentController.update.bind(departmentController));
departmentRoutes.delete('/department/:id', departmentController.delete.bind(departmentController));
departmentRoutes.post('/department-table', departmentController.departmentTable.bind(departmentController));
departmentRoutes.get('/department-list/:company_id?', departmentController.departmentList.bind(departmentController));

export default departmentRoutes;