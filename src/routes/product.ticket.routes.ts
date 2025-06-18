import { Router } from "express";
import { ProductTicketsController } from "../controllers/product.tickets.controller";
import { checkPermission } from "../middlewares/check.permission";

const productTicketsController = new ProductTicketsController();
const productTicketRoutes = Router();

productTicketRoutes.get('/', checkPermission('product_ticket', 'read'), productTicketsController.index.bind(productTicketsController));
productTicketRoutes.get('/:id', checkPermission('product_ticket', 'view'), productTicketsController.show.bind(productTicketsController));
productTicketRoutes.post('/', checkPermission('product_ticket', 'write'), productTicketsController.store.bind(productTicketsController));
productTicketRoutes.put('/:id', checkPermission('product_ticket', 'edit'), productTicketsController.update.bind(productTicketsController));
productTicketRoutes.delete('/:id', checkPermission('product_ticket', 'delete'), productTicketsController.destroy.bind(productTicketsController));
productTicketRoutes.get('/:id/by-customer', checkPermission('product_ticket', 'view'), productTicketsController.fetchByCustomerId.bind(productTicketsController));
productTicketRoutes.post('/change/:field/:id/', checkPermission('product_ticket', 'change_field'), productTicketsController.changeStatusOrPriority.bind(productTicketsController));
productTicketRoutes.post('/assign/:id', checkPermission('product_ticket', 'assign'), productTicketsController.changeAssignee.bind(productTicketsController));
productTicketRoutes.get('/dynamic/list/:id?', checkPermission('product_ticket', 'read'),productTicketsController.getListByField);
productTicketRoutes.put('/:id/contact-person', checkPermission('product_ticket', 'edit'), productTicketsController.updateContactPerson);


export default productTicketRoutes;
