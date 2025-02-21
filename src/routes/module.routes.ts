import { ModulesController } from '../controllers/modules.controller';
import { Router } from 'express';

const moduleRoutes = Router();
const modulesController = new ModulesController();

moduleRoutes.get('/module', modulesController.index.bind(modulesController));
moduleRoutes.get('/module/:id', modulesController.show.bind(modulesController));
moduleRoutes.post('/module', modulesController.create.bind(modulesController));
moduleRoutes.put('/module/:id', modulesController.update.bind(modulesController));
moduleRoutes.delete('/module/:id', modulesController.destroy.bind(modulesController));

export default moduleRoutes