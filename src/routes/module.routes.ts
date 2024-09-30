import { ModuleController } from '../controllers/modules.controller';
import { Router } from 'express';

const moduleRoutes = Router();
const moduleController = new ModuleController();

moduleRoutes.get('/modules', moduleController.index.bind(moduleController));

export default moduleRoutes