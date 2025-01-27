import { Router } from "express";

import { SubscriptionTicketsController } from "../controllers/subscription.tickets.controller";

const subscriptionTicketRoutes = Router();
const subscriptionTicketsController = new SubscriptionTicketsController();

subscriptionTicketRoutes.get('/', subscriptionTicketsController.index.bind(subscriptionTicketsController));
subscriptionTicketRoutes.get('/:id', subscriptionTicketsController.show.bind(subscriptionTicketsController));
subscriptionTicketRoutes.post('/', subscriptionTicketsController.create.bind(subscriptionTicketsController));
subscriptionTicketRoutes.put('/:id', subscriptionTicketsController.update.bind(subscriptionTicketsController));
subscriptionTicketRoutes.delete('/:id', subscriptionTicketsController.delete.bind(subscriptionTicketsController));
subscriptionTicketRoutes.post('/change/:field/:id', subscriptionTicketsController.changeStatusOrPriority.bind(subscriptionTicketsController));
subscriptionTicketRoutes.post('/change-assignee/:id', subscriptionTicketsController.assign.bind(subscriptionTicketsController));

export default subscriptionTicketRoutes