import { CustomerCategoriesController } from "../controllers/customer.categories.controller";
import { Router } from "express";
import { checkPermission } from '../middlewares/check.permission';
import  configureMulter  from "../utils/file.uploader.helper";
import { metadata } from "../middlewares/metadata";
import { CheckJwt } from "../middlewares/check.jwt";

const customerCategoryRoutes = Router();
const customerCategoriesController = new CustomerCategoriesController();
const upload = configureMulter('customer_categories', 2 * 1024 * 1024, ['image/jpeg', 'image/png', 'image/jpg', 'image/gif', 'image/webp']);

customerCategoryRoutes.get('/list', checkPermission('customer_category', 'read'), customerCategoriesController.list);
customerCategoryRoutes.get('/', checkPermission('customer_category', 'read'), customerCategoriesController.getAll);
customerCategoryRoutes.get('/:id', checkPermission('customer_category', 'view'), customerCategoriesController.show);
customerCategoryRoutes.post('/', upload.single('icon'), metadata, CheckJwt.check,  checkPermission('customer_category', 'write'), customerCategoriesController.create);
customerCategoryRoutes.put('/:id', upload.single('icon'), metadata, CheckJwt.check,  checkPermission('customer_category', 'edit'), customerCategoriesController.update);
customerCategoryRoutes.delete('/:id', checkPermission('customer_category', 'delete'), customerCategoriesController.delete);
customerCategoryRoutes.get('/dynamic/list', checkPermission('customer_category', 'read'), customerCategoriesController.getListByField);

export default customerCategoryRoutes