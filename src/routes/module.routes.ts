import { ModuleController } from '../controllers/modules.controller';
import { Router } from 'express';
import { CheckJwt } from '../middlewares/checkjwt';

const moduleRoutes = Router();
const moduleController = new ModuleController();

moduleRoutes.get('/modules', CheckJwt.check, moduleController.index.bind(moduleController));
moduleRoutes.get('/modules/:id', CheckJwt.check, moduleController.show.bind(moduleController));
moduleRoutes.post('/modules', CheckJwt.check, moduleController.create.bind(moduleController));

export default moduleRoutes