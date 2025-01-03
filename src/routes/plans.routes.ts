import { Request, Response, Router } from 'express';

import { PlansController } from '../controllers/plans.controller';

const planRoutes = Router();
const plansController = new PlansController();

planRoutes.get('/plans', plansController.index.bind(plansController));
planRoutes.get('/subscription-plans/:id?', plansController.getSubscriptionPlans.bind(plansController));
planRoutes.get('/plans/:id', plansController.show.bind(plansController));
planRoutes.post('/plans', plansController.create.bind(plansController));
planRoutes.put('/plans/:id', plansController.update.bind(plansController));
planRoutes.delete('/plans/:id', plansController.destroy.bind(plansController));

export default planRoutes;