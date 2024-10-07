import { Router } from 'express';
import { EmployeeController } from '../controllers/employee.controller';
import configureMulter from '../shared/fileUpload.helper';
import { CheckJwt } from '../middlewares/checkjwt';

// Configure multer for employee uploads (2 MB limit and allowed types)
const uploadEmployee = configureMulter('employee', 2 * 1024 * 1024, ['image/jpeg', 'image/png', 'image/jpg']);
const employeeController = new EmployeeController();
const employeeRoutes = Router();

employeeRoutes.route('/employee/:id')
.get(CheckJwt.check, employeeController.show.bind(employeeController))
.put(CheckJwt.check, uploadEmployee.single('avatar'), employeeController.update.bind(employeeController))
.delete(CheckJwt.check, employeeController.destroy.bind(employeeController));

employeeRoutes.route('/employee') .post(uploadEmployee.single('avatar'), CheckJwt.check, employeeController.create.bind(employeeController));
employeeRoutes.post('/employee-table?:filters', CheckJwt.check, employeeController.employeeTable.bind(employeeController));

export default employeeRoutes;
