import { CustomerCategoriesController } from "../controllers/customer.categories.controller";
import { Router } from "express";
import { checkPermission } from '../middlewares/check.permission';

const customerCategoryRoutes = Router();
const customerCategoriesController = new CustomerCategoriesController();

customerCategoryRoutes.get('/list', checkPermission('customer_category', 'read'), customerCategoriesController.list);
customerCategoryRoutes.get('/', checkPermission('customer_category', 'read'), customerCategoriesController.getAll);
customerCategoryRoutes.get('/:id', checkPermission('customer_category', 'view'), customerCategoriesController.show);
customerCategoryRoutes.post('/', checkPermission('customer_category', 'write'), customerCategoriesController.create);
customerCategoryRoutes.put('/:id', checkPermission('customer_category', 'edit'), customerCategoriesController.update);
customerCategoryRoutes.delete('/:id', checkPermission('customer_category', 'delete'), customerCategoriesController.delete);
customerCategoryRoutes.get('/dynamic/list', checkPermission('customer_category', 'read'), customerCategoriesController.getListByField);

export default customerCategoryRoutes