import { Router } from "express";
import { CustomerController } from "../controllers/customers.controller";
import configureMulter from "../utils/file.uploader.helper";

const customerRoutes = Router();
const customersController = new CustomerController();

const customerUpload = configureMulter('customers', 50 * 1024 * 1024, ['text/csv', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel']);
const singleUpload = customerUpload.single('file');


customerRoutes.get('/customers', customersController.index.bind(customersController));
customerRoutes.get('/customers/:id', customersController.show.bind(customersController));
customerRoutes.post('/customers', customersController.create.bind(customersController));
customerRoutes.put('/customers/:id', customersController.update.bind(customersController));
customerRoutes.delete('/customers/:id', customersController.delete.bind(customersController));
customerRoutes.get('/customers-list', customersController.customerList.bind(customersController));
customerRoutes.post('/customers/upload', singleUpload, customersController.uploadFile.bind(customersController));
customerRoutes.post('/customers/products', customersController.createCustomerProduct.bind(customersController));
customerRoutes.get('/customers/products/:id', customersController.showCustomerProduct.bind(customersController));
customerRoutes.put('/customers/products/:id', customersController.updateCustomerProduct.bind(customersController));
customerRoutes.get('/customers/products-list/:id', customersController.listCustomerProduct);

export default customerRoutes;