import { Router } from "express";
import { ProductTicketsController } from "../controllers/product.tickets.controller";

const productTicketsController = new ProductTicketsController();
const productTicketRoutes = Router();

productTicketRoutes.get('/', productTicketsController.index.bind(productTicketsController));
productTicketRoutes.get('/:id', productTicketsController.show.bind(productTicketsController));
productTicketRoutes.post('/', productTicketsController.store.bind(productTicketsController));
productTicketRoutes.put('/:id', productTicketsController.update.bind(productTicketsController));
productTicketRoutes.delete('/:id', productTicketsController.destroy.bind(productTicketsController));
productTicketRoutes.get('/:id/by-customer', productTicketsController.fetchByCustomerId.bind(productTicketsController));
productTicketRoutes.post('/change/:field/:id', productTicketsController.changeStatusOrPriority.bind(productTicketsController));
productTicketRoutes.post('/change-assignee/:id', productTicketsController.changeAssignee.bind(productTicketsController));


export default productTicketRoutes;
