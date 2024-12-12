import { ModulesController } from '../controllers/modules.controller';
import { Router } from 'express';

const moduleRoutes = Router();
const modulesController = new ModulesController();

moduleRoutes.get('/modules', modulesController.index.bind(modulesController));
moduleRoutes.get('/modules/:id', modulesController.show.bind(modulesController));
moduleRoutes.post('/modules', modulesController.create.bind(modulesController));
moduleRoutes.put('/modules/:id', modulesController.update.bind(modulesController));
moduleRoutes.delete('/modules/:id', modulesController.destroy.bind(modulesController));

export default moduleRoutes