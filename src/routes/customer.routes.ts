import { Router } from "express";
import { CustomerController } from "../controllers/customers.controller";
import multer from 'multer';
import path from "path";
import fs from 'fs';

const customerRoutes = Router();
const customersController = new CustomerController();

const upload = multer({ storage: multer.memoryStorage() }).single('file');



customerRoutes.get('/customers', customersController.index.bind(customersController));
customerRoutes.get('/customers/:id', customersController.show.bind(customersController));
customerRoutes.post('/customers', customersController.create.bind(customersController));
customerRoutes.put('/customers/:id', customersController.update.bind(customersController));
customerRoutes.delete('/customers/:id', customersController.delete.bind(customersController));
customerRoutes.get('/customers-list', customersController.customerList.bind(customersController));
// customerRoutes.post('/customers/upload', upload.single('file'), customersController.uploadFile.bind(customersController));

export default customerRoutes;