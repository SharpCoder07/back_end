import { Router } from "express";

import { PlanTicketsController } from "../controllers/plan.tickets.controller";

const planTicketRoutes = Router();
const planTicketsController = new PlanTicketsController();

planTicketRoutes.get('/', planTicketsController.index.bind(planTicketsController));
planTicketRoutes.get('/:id', planTicketsController.show.bind(planTicketsController));
planTicketRoutes.post('/', planTicketsController.create.bind(planTicketsController));
planTicketRoutes.put('/:id', planTicketsController.update.bind(planTicketsController));
planTicketRoutes.delete('/:id', planTicketsController.delete.bind(planTicketsController));
planTicketRoutes.post('/change/:field/:id', planTicketsController.changeStatusOrPriority.bind(planTicketsController));
planTicketRoutes.post('/change-assignee/:id', planTicketsController.changeAssignee.bind(planTicketsController));

export default planTicketRoutes