import { Router } from "express";
import { CategoriesController } from "../controllers/categories.controller";

const categoryRoutes = Router();
const categoriesController = new CategoriesController();

categoryRoutes.get('/categories', categoriesController.index.bind(categoriesController));
categoryRoutes.get('/categories/:id', categoriesController.show.bind(categoriesController));
categoryRoutes.post('/categories', categoriesController.create.bind(categoriesController));
categoryRoutes.put('/categories/:id', categoriesController.update.bind(categoriesController));
categoryRoutes.delete('/categories/:id', categoriesController.delete.bind(categoriesController));
categoryRoutes.get('/categories-list', categoriesController.categoryList.bind(categoriesController));

export default categoryRoutes