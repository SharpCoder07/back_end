import { AnonymousTicketController } from "../controllers/anonymous.tickets.controller";
import { Router } from "express";
import { checkPermission } from "../middlewares/check.permission";

const anonymousTicketRoutes = Router();
const anonymousTicketController = new AnonymousTicketController();

anonymousTicketRoutes.get("/", anonymousTicketController.index);
anonymousTicketRoutes.post("/", anonymousTicketController.create);
anonymousTicketRoutes.put("/:id", anonymousTicketController.update);
anonymousTicketRoutes.get("/:id", anonymousTicketController.show);
anonymousTicketRoutes.post("/assign/:id", anonymousTicketController.assign);
anonymousTicketRoutes.post("/change/:field/:id", anonymousTicketController.changeStatusOrPriority);
anonymousTicketRoutes.get("/dynamic/list", anonymousTicketController.getListByField);
// anonymousTicketRoutes.delete("/:id", anonymousTicketController.destroy);

export default anonymousTicketRoutes;