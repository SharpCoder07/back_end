import { Router } from "express";
import { RepliesController } from "../controllers/replies.controller";
import { checkPermission } from "../middlewares/check.permission";

const replyRoutes = Router();
const repliesController = new RepliesController();

replyRoutes.get("/", checkPermission('reply', 'read'), repliesController.index.bind(repliesController));
replyRoutes.get("/:id", checkPermission('reply', 'view'), repliesController.show.bind(repliesController));
replyRoutes.get("/by-ticket/:id", checkPermission('reply', 'view'), repliesController.getByTicketId.bind(repliesController));
replyRoutes.post("/", checkPermission('reply', 'write'), repliesController.create.bind(repliesController));
replyRoutes.put("/:id", checkPermission('reply', 'edit'), repliesController.update.bind(repliesController));
replyRoutes.delete("/:id", checkPermission('reply', 'delete'), repliesController.destroy.bind(repliesController));

export default replyRoutes;
