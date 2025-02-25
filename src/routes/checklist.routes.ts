import { CheckListController } from '../controllers/checklists.controller';
import { Router } from "express";
import { checkPermission } from '../middlewares/check.permission';

const checklistRoutes = Router();
const checklistController = new CheckListController();

checklistRoutes.get('/', checkPermission('checklist', 'read'), checklistController.index.bind(checklistController));
checklistRoutes.get('/:id', checkPermission('checklist', 'read'), checklistController.show.bind(checklistController));
checklistRoutes.post('/', checkPermission('checklist', 'read'), checklistController.create.bind(checklistController));
checklistRoutes.put('/:id', checkPermission('checklist', 'read'), checklistController.update.bind(checklistController));
checklistRoutes.delete('/:id', checkPermission('checklist', 'read'), checklistController.delete.bind(checklistController));

export default checklistRoutes;