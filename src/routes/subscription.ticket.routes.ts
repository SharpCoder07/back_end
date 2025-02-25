import { Router } from "express";

import { SubscriptionTicketsController } from "../controllers/subscription.tickets.controller";
import { checkPermission } from "../middlewares/check.permission";

const subscriptionTicketRoutes = Router();
const subscriptionTicketsController = new SubscriptionTicketsController();

subscriptionTicketRoutes.get('/', checkPermission('subscription-tickets', 'read'), subscriptionTicketsController.index.bind(subscriptionTicketsController));
subscriptionTicketRoutes.get('/:id', checkPermission('subscription-tickets', 'view'), subscriptionTicketsController.show.bind(subscriptionTicketsController));
subscriptionTicketRoutes.post('/', checkPermission('subscription-tickets', 'write'), subscriptionTicketsController.create.bind(subscriptionTicketsController));
subscriptionTicketRoutes.put('/:id', checkPermission('subscription-tickets', 'edit'), subscriptionTicketsController.update.bind(subscriptionTicketsController));
subscriptionTicketRoutes.delete('/:id', checkPermission('subscription-tickets', 'delete'), subscriptionTicketsController.delete.bind(subscriptionTicketsController));
subscriptionTicketRoutes.post('/change/:field/:id', checkPermission('product-tickets', 'change_field'), subscriptionTicketsController.changeStatusOrPriority.bind(subscriptionTicketsController));
subscriptionTicketRoutes.post('/assign/:id', checkPermission('subscription-tickets', 'assign'), subscriptionTicketsController.assign.bind(subscriptionTicketsController));

export default subscriptionTicketRoutes