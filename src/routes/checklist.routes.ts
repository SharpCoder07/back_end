import { CheckListController } from '../controllers/checklists.controller';
import { Router } from "express";

const checklistRoutes = Router();
const checklistController = new CheckListController();

checklistRoutes.get('/checklists', checklistController.index.bind(checklistController));
checklistRoutes.get('/checklists/:id', checklistController.show.bind(checklistController));
checklistRoutes.post('/checklists', checklistController.create.bind(checklistController));
checklistRoutes.put('/checklists/:id', checklistController.update.bind(checklistController));
checklistRoutes.delete('/checklists/:id', checklistController.delete.bind(checklistController));

export default checklistRoutes;