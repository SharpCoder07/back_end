import { ModulesController } from '../controllers/modules.controller';
import { Router } from 'express';
import { checkPermission } from '../middlewares/check.permission';

const moduleRoutes = Router();
const modulesController = new ModulesController();

moduleRoutes.get('/', checkPermission('module', 'read'), modulesController.index.bind(modulesController));
moduleRoutes.get('/:id', checkPermission('module', 'view'), modulesController.show.bind(modulesController));
moduleRoutes.post('/', checkPermission('module', 'write'), modulesController.create.bind(modulesController));
moduleRoutes.put('/:id', checkPermission('module', 'edit'), modulesController.update.bind(modulesController));
moduleRoutes.delete('/:id', checkPermission('module', 'delete'), modulesController.destroy.bind(modulesController));

export default moduleRoutes