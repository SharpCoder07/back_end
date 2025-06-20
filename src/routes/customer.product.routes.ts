import { Router } from "express";
import { checkPermission } from "../middlewares/check.permission";
import { CustomerProductsController } from "../controllers/customer.products.controller";

const customerProductRoutes = Router();
const customerProductsController = new CustomerProductsController();

customerProductRoutes.get('/', checkPermission('customer_product', 'read'), customerProductsController.index);
customerProductRoutes.get('/dynamic/list', checkPermission('customer_product', 'read'),customerProductsController.getListByField);
customerProductRoutes.delete('/:id', checkPermission('customer_product', 'delete'),customerProductsController.delete);
customerProductRoutes.post('/change/:field/:id/', checkPermission('customer_product', 'change_field'), customerProductsController.changeStage);



export default customerProductRoutes;