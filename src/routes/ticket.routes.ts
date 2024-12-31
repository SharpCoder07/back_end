import { Router } from "express";

import { TicketsController } from "../controllers/tickets.controller";

const ticketRoutes = Router();
const ticketsController = new TicketsController();

ticketRoutes.get('/', ticketsController.index.bind(ticketsController));
ticketRoutes.get('/:id', ticketsController.show.bind(ticketsController));
ticketRoutes.post('/', ticketsController.create.bind(ticketsController));
ticketRoutes.put('/:id', ticketsController.update.bind(ticketsController));
ticketRoutes.delete('/:id', ticketsController.delete.bind(ticketsController));
ticketRoutes.post('/change/:field/:id', ticketsController.changeStatusOrPriority.bind(ticketsController));
// ticketRoutes.post('/change-priority/:id', ticketsController.changePriority.bind(ticketsController));
// ticketRoutes.post('/change-assignee/:id', ticketsController.changeAssignee.bind(ticketsController));

export default ticketRoutes