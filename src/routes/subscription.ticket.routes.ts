import { Router } from "express";

import { SubscriptionTicketsController } from "../controllers/subscription.tickets.controller";
import { checkPermission } from "../middlewares/check.permission";

const subscriptionTicketRoutes = Router();
const subscriptionTicketsController = new SubscriptionTicketsController();

subscriptionTicketRoutes.get('/', checkPermission('subscription_ticket', 'read'), subscriptionTicketsController.index.bind(subscriptionTicketsController));
subscriptionTicketRoutes.get('/:id', checkPermission('subscription_ticket', 'view'), subscriptionTicketsController.show.bind(subscriptionTicketsController));
subscriptionTicketRoutes.post('/', checkPermission('subscription_ticket', 'write'), subscriptionTicketsController.create.bind(subscriptionTicketsController));
subscriptionTicketRoutes.put('/:id', checkPermission('subscription_ticket', 'edit'), subscriptionTicketsController.update.bind(subscriptionTicketsController));
subscriptionTicketRoutes.delete('/:id', checkPermission('subscription_ticket', 'delete'), subscriptionTicketsController.delete.bind(subscriptionTicketsController));
subscriptionTicketRoutes.post('/change/:field/:id', checkPermission('subscription_ticket', 'change_field'), subscriptionTicketsController.changeStatusOrPriority.bind(subscriptionTicketsController));
subscriptionTicketRoutes.post('/assign/:id', checkPermission('subscription_ticket', 'assign'), subscriptionTicketsController.assign.bind(subscriptionTicketsController));
subscriptionTicketRoutes.get('/dynamic/list/:id?', subscriptionTicketsController.getListByField);
subscriptionTicketRoutes.get('/customer/:id', subscriptionTicketsController.getByCustomerId);
subscriptionTicketRoutes.put('/:id/contact-person', checkPermission('subscription_ticket', 'edit'), subscriptionTicketsController.updateContactPerson);


export default subscriptionTicketRoutes