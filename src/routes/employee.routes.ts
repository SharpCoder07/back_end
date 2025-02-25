import { Router } from 'express';
import { EmployeesController } from '../controllers/employees.controller';
import configureMulter from '../utils/file.uploader.helper';
import { CheckJwt } from '../middlewares/check.jwt';
import { checkPermission } from '../middlewares/check.permission';

// Configure multer for employee uploads (2 MB limit and allowed types)
const uploadEmployee = configureMulter('employees', 2 * 1024 * 1024, ['image/jpeg', 'image/png', 'image/jpg']);
const employeesController = new EmployeesController();
const employeeRoutes = Router();

employeeRoutes.route('/:id')
.get(checkPermission('employee', 'view'), employeesController.show.bind(employeesController))
.put(checkPermission('employee', 'edit'), uploadEmployee.single('avatar'), employeesController.update.bind(employeesController))
.delete(checkPermission('employee', 'delete'), employeesController.destroy.bind(employeesController));

employeeRoutes.route('/').post(uploadEmployee.single('avatar'), checkPermission('employee', 'write'), employeesController.create.bind(employeesController));
employeeRoutes.get('/?:filters', checkPermission('employee', 'read'), employeesController.findAll.bind(employeesController));
employeeRoutes.get('/list/:id', checkPermission('employee', 'read'), employeesController.list);

export default employeeRoutes;
