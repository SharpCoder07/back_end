import { Router } from "express";
import { EntityTagsController } from "../controllers/entity.tags.controller";

const entityTagRoutes = Router();
const entityTagsController = new EntityTagsController();

entityTagRoutes.get('/list', entityTagsController.list);
entityTagRoutes.get('/', entityTagsController.getAll);
entityTagRoutes.get('/:id', entityTagsController.get);
entityTagRoutes.post('/', entityTagsController.create);
entityTagRoutes.put('/:id', entityTagsController.update);
entityTagRoutes.delete('/:id', entityTagsController.delete);

export default entityTagRoutes;