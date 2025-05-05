import { Router } from "express";
import { CustomerController } from "../controllers/customers.controller";
import configureMulter from "../utils/file.uploader.helper";
import { checkPermission } from "../middlewares/check.permission";
import multer from "multer";
import { metadata } from "../middlewares/metadata";
import { CheckJwt } from "../middlewares/check.jwt";

const customerRoutes = Router();
const customersController = new CustomerController();

const customerUpload = configureMulter('customers', 50 * 1024 * 1024, ['text/csv', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel']);
const singleUpload = customerUpload.single('file');
const upload = multer({ storage: multer.memoryStorage() });



customerRoutes.post('/import', upload.single('file'), metadata, CheckJwt.check, checkPermission('customer', 'write'), customersController.import);
customerRoutes.get('/list', customersController.customerList.bind(customersController));
customerRoutes.get('/', checkPermission('customer', 'read'), customersController.index.bind(customersController));
customerRoutes.get('/:id', checkPermission('customer', 'view'), customersController.show.bind(customersController));
customerRoutes.post('/', checkPermission('customer', 'write'), customersController.create.bind(customersController));
customerRoutes.put('/:id', checkPermission('customer', 'edit'), customersController.update.bind(customersController));
customerRoutes.delete('/:id', checkPermission('customer', 'delete'), customersController.delete.bind(customersController));
customerRoutes.post('/upload', singleUpload, checkPermission('customer', 'upload'), customersController.uploadFile.bind(customersController));
customerRoutes.post('/products', checkPermission('customer_product', 'write'), customersController.createCustomerProduct.bind(customersController));
customerRoutes.get('/products/:id', checkPermission('customer_product', 'view'), customersController.showCustomerProduct.bind(customersController));
customerRoutes.put('/products/:id', checkPermission('customer_product', 'edit'), customersController.updateCustomerProduct.bind(customersController));
customerRoutes.get('/products-list/:id', checkPermission('customer_product', 'read'), customersController.listCustomerProduct);
customerRoutes.get('/valid-products-list/:id', checkPermission('customer_product', 'read'), customersController.fetchValidCustomerProducts);
customerRoutes.get('/dynamic/list', checkPermission('customer', 'read'), customersController.getListByField);
customerRoutes.get('/latest/plan/:id', checkPermission('customer', 'read'), customersController.latestPlan);

export default customerRoutes;