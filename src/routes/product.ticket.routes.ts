import { Router } from "express";
import { ProductTicketsController } from "../controllers/product.tickets.controller";
import { checkPermission } from "../middlewares/check.permission";

const productTicketsController = new ProductTicketsController();
const productTicketRoutes = Router();

productTicketRoutes.get('/', checkPermission('product-tickets', 'read'), productTicketsController.index.bind(productTicketsController));
productTicketRoutes.get('/:id', checkPermission('product-tickets', 'view'), productTicketsController.show.bind(productTicketsController));
productTicketRoutes.post('/', checkPermission('product-tickets', 'write'), productTicketsController.store.bind(productTicketsController));
productTicketRoutes.put('/:id', checkPermission('product-tickets', 'edit'), productTicketsController.update.bind(productTicketsController));
productTicketRoutes.delete('/:id', checkPermission('product-tickets', 'delete'), productTicketsController.destroy.bind(productTicketsController));
productTicketRoutes.get('/:id/by-customer', checkPermission('product-tickets', 'view'), productTicketsController.fetchByCustomerId.bind(productTicketsController));
productTicketRoutes.post('/change/:field/:id/', checkPermission('product-tickets', 'change_field'), productTicketsController.changeStatusOrPriority.bind(productTicketsController));
productTicketRoutes.post('/assign/:id', checkPermission('product-tickets', 'assign'), productTicketsController.changeAssignee.bind(productTicketsController));


export default productTicketRoutes;
