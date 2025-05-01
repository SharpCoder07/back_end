import { Router } from "express";
import { CategoriesController } from "../controllers/categories.controller";
import { checkPermission } from "../middlewares/check.permission";

const categoryRoutes = Router();
const categoriesController = new CategoriesController();

categoryRoutes.get('/list', checkPermission('category', 'read'), categoriesController.categoryList.bind(categoriesController));
categoryRoutes.get('/', checkPermission('category', 'read'), categoriesController.index.bind(categoriesController));
categoryRoutes.get('/:id', checkPermission('category', 'view'), categoriesController.show.bind(categoriesController));
categoryRoutes.post('/', checkPermission('category', 'write'), categoriesController.create.bind(categoriesController));
categoryRoutes.put('/:id', checkPermission('category', 'edit'), categoriesController.update.bind(categoriesController));
categoryRoutes.delete('/:id', checkPermission('category', 'delete'), categoriesController.delete.bind(categoriesController));
categoryRoutes.get('/dynamic/list', checkPermission('category', 'read'), categoriesController.getListByField);

export default categoryRoutes