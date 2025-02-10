import { Router } from 'express';
import { EmployeesController } from '../controllers/employees.controller';
import configureMulter from '../utils/file.uploader.helper';
import { CheckJwt } from '../middlewares/check.jwt';

// Configure multer for employee uploads (2 MB limit and allowed types)
const uploadEmployee = configureMulter('employees', 2 * 1024 * 1024, ['image/jpeg', 'image/png', 'image/jpg']);
const employeesController = new EmployeesController();
const employeeRoutes = Router();

employeeRoutes.route('/employee/:id')
.get( employeesController.show.bind(employeesController))
.put(uploadEmployee.single('avatar'), employeesController.update.bind(employeesController))
.delete( employeesController.destroy.bind(employeesController));

employeeRoutes.route('/employee').post(uploadEmployee.single('avatar'),  employeesController.create.bind(employeesController));
employeeRoutes.get('/employee?:filters',  employeesController.findAll.bind(employeesController));
employeeRoutes.get('/employee-list/:id', employeesController.list);

export default employeeRoutes;
