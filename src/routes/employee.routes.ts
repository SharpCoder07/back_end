import { Router } from 'express';
import { EmployeeController } from '../controllers/employee.controller';
import configureMulter from '../shared/fileUpload.helper';

const uploadEmployee = configureMulter('employee', 2 * 1024 * 1024, ['image/jpeg', 'image/png', 'image/jpg']); // 2 MB limit and allowed types

const employeeController = new EmployeeController();
const employeeRoutes = Router();

// Define routes and corresponding controller methods
employeeRoutes
    .route('/employee')
    // .get(employeeController.index.bind(employeeController)) // List all employees
    .post(employeeController.create.bind(employeeController)); // Create a new employee

employeeRoutes
    .route('/employee/:id')
    .get(employeeController.show.bind(employeeController)) // Get employee by ID
    .put(employeeController.update.bind(employeeController)) // Update employee by ID
    .delete(employeeController.destroy.bind(employeeController)); // Delete employee by ID

// Handle file upload
employeeRoutes.post('/employee/upload', uploadEmployee.single('avatar'), employeeController.uploadImage.bind(employeeController));
employeeRoutes.post('/employee-table', employeeController.employeeTable.bind(employeeController));

export default employeeRoutes;