import { Router } from 'express';
import { EmployeeController } from '../controllers/employee.controller';
import configureMulter from '../utils/file.uploader.helper';

// Configure multer for employee uploads (2 MB limit and allowed types)
const uploadEmployee = configureMulter('employee', 2 * 1024 * 1024, ['image/jpeg', 'image/png', 'image/jpg']);
const employeeController = new EmployeeController();
const employeeRoutes = Router();

employeeRoutes.route('/employee/:id')
.get(employeeController.show.bind(employeeController))
.put(uploadEmployee.single('avatar'),employeeController.update.bind(employeeController))
.delete(employeeController.destroy.bind(employeeController));

employeeRoutes.route('/employee') .post(uploadEmployee.single('avatar'), employeeController.create.bind(employeeController));
employeeRoutes.post('/employee-table?:filters', employeeController.employeeTable.bind(employeeController));

export default employeeRoutes;
