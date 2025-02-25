import { Router } from "express";
import { RepliesController } from "../controllers/replies.controller";
import { checkPermission } from "../middlewares/check.permission";

const replyRoutes = Router();
const repliesController = new RepliesController();

replyRoutes.get("/", checkPermission('ticket', 'read'), repliesController.index.bind(repliesController));
replyRoutes.get("/:id", checkPermission('ticket', 'view'), repliesController.show.bind(repliesController));
replyRoutes.get("/by-ticket/:id", checkPermission('ticket', 'view'), repliesController.getByTicketId.bind(repliesController));
replyRoutes.post("/", checkPermission('ticket', 'write'), repliesController.create.bind(repliesController));
replyRoutes.put("/:id", checkPermission('ticket', 'edit'), repliesController.update.bind(repliesController));
replyRoutes.delete("/:id", checkPermission('ticket', 'delete'), repliesController.destroy.bind(repliesController));

export default replyRoutes;
