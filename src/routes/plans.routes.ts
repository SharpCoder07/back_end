import { Request, Response, Router } from 'express';

import { PlansController } from '../controllers/plans.controller';
import { checkPermission } from '../middlewares/check.permission';

const planRoutes = Router();
const plansController = new PlansController();

planRoutes.get('/', checkPermission('plan', 'read'), plansController.index.bind(plansController));
planRoutes.get('/:id', checkPermission('plan', 'view'),plansController.show.bind(plansController));
planRoutes.post('/', checkPermission('plan', 'write'),plansController.create.bind(plansController));
planRoutes.put('/:id', checkPermission('plan', 'edit'),plansController.update.bind(plansController));
planRoutes.delete('/:id', checkPermission('plan', 'delete'),plansController.destroy.bind(plansController));
planRoutes.get('/dynamic/list', checkPermission('plan', 'read'), plansController.getListByField);

export default planRoutes;