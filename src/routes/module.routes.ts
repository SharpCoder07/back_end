import { ModulesController } from '../controllers/modules.controller';
import { Router } from 'express';
import { checkPermission } from '../middlewares/check.permission';

const moduleRoutes = Router();
const modulesController = new ModulesController();

moduleRoutes.get('/list', checkPermission('module', 'read'), modulesController.list);
moduleRoutes.get('/', checkPermission('module', 'read'), modulesController.index);
moduleRoutes.get('/:id', checkPermission('module', 'view'), modulesController.show);
moduleRoutes.post('/', checkPermission('module', 'write'), modulesController.create);
moduleRoutes.put('/:id', checkPermission('module', 'edit'), modulesController.update);
moduleRoutes.delete('/:id', checkPermission('module', 'delete'), modulesController.destroy);

export default moduleRoutes