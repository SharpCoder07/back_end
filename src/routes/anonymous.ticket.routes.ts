import { AnonymousTicketController } from "../controllers/anonymous.tickets.controller";
import { Router } from "express";
import { checkPermission } from "../middlewares/check.permission";

const anonymousTicketRoutes = Router();
const anonymousTicketController = new AnonymousTicketController();

anonymousTicketRoutes.get("/", checkPermission('anonymous_ticket', 'read'), anonymousTicketController.index);
anonymousTicketRoutes.post("/", checkPermission('anonymous_ticket', 'write'), anonymousTicketController.create);
anonymousTicketRoutes.put("/:id", checkPermission('anonymous_ticket', 'edit'), anonymousTicketController.update);
anonymousTicketRoutes.get("/:id", checkPermission('anonymous_ticket', 'view'), anonymousTicketController.show);
anonymousTicketRoutes.post("/assign/:id", checkPermission('anonymous_ticket', 'assign'), anonymousTicketController.assign);
anonymousTicketRoutes.post("/change/:field/:id", checkPermission('anonymous_ticket', 'change_field'), anonymousTicketController.changeStatusOrPriority);
anonymousTicketRoutes.get("/dynamic/list/:id?", anonymousTicketController.getListByField);
anonymousTicketRoutes.delete("/:id", checkPermission('anonymous_ticket', 'delete'), anonymousTicketController.delete);
anonymousTicketRoutes.get("/customer/:id", checkPermission('anonymous_ticket', 'view'), anonymousTicketController.getByCustomerId);
anonymousTicketRoutes.put('/:id/contact-person', checkPermission('anonymous_ticket', 'edit'), anonymousTicketController.updateContactPerson);


export default anonymousTicketRoutes;