import { CheckListController } from '../controllers/checklists.controller';
import { Router } from "express";

const checklistRoutes = Router();
const checklistController = new CheckListController();

checklistRoutes.get('/checklist', checklistController.index.bind(checklistController));
checklistRoutes.get('/checklist/:id', checklistController.show.bind(checklistController));
checklistRoutes.post('/checklist', checklistController.create.bind(checklistController));
checklistRoutes.put('/checklist/:id', checklistController.update.bind(checklistController));
checklistRoutes.delete('/checklist/:id', checklistController.delete.bind(checklistController));

export default checklistRoutes;