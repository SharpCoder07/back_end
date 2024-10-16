import { Router } from 'express';
import { EmployeesController } from '../controllers/employees.controller';
import configureMulter from '../utils/file.uploader.helper';
import { CheckJwt } from '../middlewares/checkjwt';

// Configure multer for employee uploads (2 MB limit and allowed types)
const uploadEmployee = configureMulter('employee', 2 * 1024 * 1024, ['image/jpeg', 'image/png', 'image/jpg']);
const employeesController = new EmployeesController();
const employeeRoutes = Router();

employeeRoutes.route('/employee/:id')
.get(CheckJwt.check, employeesController.show.bind(employeesController))
.put(uploadEmployee.single('avatar'),CheckJwt.check, employeesController.update.bind(employeesController))
.delete(CheckJwt.check, employeesController.destroy.bind(employeesController));

employeeRoutes.route('/employee') .post(uploadEmployee.single('avatar'), CheckJwt.check, employeesController.create.bind(employeesController));
employeeRoutes.get('/employee?:filters', CheckJwt.check, employeesController.employeeTable.bind(employeesController));

export default employeeRoutes;
