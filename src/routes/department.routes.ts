import { Router } from "express";
import { DepartmentController } from "../controllers/department.controller"
import { DepartmentService } from "../services/department.service";
import { DepartmentRepository } from "../repositories/department.repository";
import { CheckJwt } from "../middlewares/checkjwt";

const departmentRoutes = Router();
const departmentRepository = new DepartmentRepository();
const departmentService = new DepartmentService(departmentRepository);
const departmentController  = new DepartmentController(departmentService);

departmentRoutes.get('/department', CheckJwt.check, departmentController.index.bind(departmentController));
departmentRoutes.get('/department/:id', CheckJwt.check, departmentController.show.bind(departmentController));
departmentRoutes.post('/department', CheckJwt.check, departmentController.create.bind(departmentController));
departmentRoutes.put('/department/:id', CheckJwt.check, departmentController.update.bind(departmentController));
departmentRoutes.delete('/department/:id', CheckJwt.check, departmentController.delete.bind(departmentController));
departmentRoutes.post('/department-table', CheckJwt.check, departmentController.departmentTable.bind(departmentController));
departmentRoutes.get('/department-list', CheckJwt.check, departmentController.departmentList.bind(departmentController));

export default departmentRoutes;