import { CheckListController } from '../controllers/checklists.controller';
import { Router } from "express";
import { checkPermission } from '../middlewares/check.permission';

const checklistRoutes = Router();
const checklistController = new CheckListController();

checklistRoutes.get('/', checkPermission('checklist', 'read'), checklistController.index.bind(checklistController));
checklistRoutes.get('/:id', checkPermission('checklist', 'view'), checklistController.show.bind(checklistController));
checklistRoutes.post('/', checkPermission('checklist', 'write'), checklistController.create.bind(checklistController));
checklistRoutes.put('/:id', checkPermission('checklist', 'edit'), checklistController.update.bind(checklistController));
checklistRoutes.delete('/:id', checkPermission('checklist', 'delete'), checklistController.delete.bind(checklistController));
checklistRoutes.get('/dynamic/list', checkPermission('checklist', 'read'), checklistController.getListByField);

export default checklistRoutes;