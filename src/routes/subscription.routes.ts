import { Router } from "express";
import { SubscriptionController } from "../controllers/subscriptions.controller";

const subscriptionRoutes = Router();
const subscriptionController = new SubscriptionController();

subscriptionRoutes.get('/subscriptions', subscriptionController.index.bind(subscriptionController));
subscriptionRoutes.get('/subscriptions/:id', subscriptionController.show.bind(subscriptionController));
subscriptionRoutes.post('/subscriptions', subscriptionController.create.bind(subscriptionController));
subscriptionRoutes.put('/subscriptions/:id', subscriptionController.update.bind(subscriptionController));
subscriptionRoutes.delete('/subscriptions/:id', subscriptionController.destroy.bind(subscriptionController));
subscriptionRoutes.get('/subscriptions/customer/:id', subscriptionController.subscriptionByCustomer);

export default subscriptionRoutes