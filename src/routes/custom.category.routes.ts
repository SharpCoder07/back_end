import { CustomCategoriesController } from "../controllers/custom.categories.controller";
import { Router } from "express";
import { checkPermission } from '../middlewares/check.permission';
import  configureMulter  from "../utils/file.uploader.helper";
import { metadata } from "../middlewares/metadata";
import { CheckJwt } from "../middlewares/check.jwt";

const customCategoryRoutes = Router();
const customCategoriesController = new CustomCategoriesController();
const upload = configureMulter('customer_categories', 2 * 1024 * 1024, ['image/jpeg', 'image/png', 'image/jpg', 'image/gif', 'image/webp']);

customCategoryRoutes.get('/list', checkPermission('customer_category', 'read'), customCategoriesController.list);
customCategoryRoutes.get('/', checkPermission('customer_category', 'read'), customCategoriesController.getAll);
customCategoryRoutes.get('/:id', checkPermission('customer_category', 'view'), customCategoriesController.show);
customCategoryRoutes.post('/', upload.single('icon'), metadata, CheckJwt.check,  checkPermission('customer_category', 'write'), customCategoriesController.create);
customCategoryRoutes.put('/:id', upload.single('icon'), metadata, CheckJwt.check,  checkPermission('customer_category', 'edit'), customCategoriesController.update);
customCategoryRoutes.delete('/:id', checkPermission('customer_category', 'delete'), customCategoriesController.delete);
customCategoryRoutes.get('/dynamic/list', checkPermission('customer_category', 'read'), customCategoriesController.getListByField);

export default customCategoryRoutes