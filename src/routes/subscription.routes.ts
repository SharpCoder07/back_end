import { Router } from "express";
import { SubscriptionController } from "../controllers/subscriptions.controller";
import { checkPermission } from "../middlewares/check.permission";

const subscriptionRoutes = Router();
const subscriptionController = new SubscriptionController();

subscriptionRoutes.get('/', checkPermission('subscription', 'read'), subscriptionController.index.bind(subscriptionController));
subscriptionRoutes.get('/:id', checkPermission('subscription', 'view'), subscriptionController.show.bind(subscriptionController));
subscriptionRoutes.post('/', checkPermission('subscription', 'write'), subscriptionController.create.bind(subscriptionController));
subscriptionRoutes.put('/:id', checkPermission('subscription', 'edit'), subscriptionController.update.bind(subscriptionController));
subscriptionRoutes.delete('/:id', checkPermission('subscription', 'delete'), subscriptionController.destroy.bind(subscriptionController));
subscriptionRoutes.get('/customer/:id', checkPermission('subscription', 'view'), subscriptionController.subscriptionByCustomer);

export default subscriptionRoutes