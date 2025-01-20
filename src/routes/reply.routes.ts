import { Router } from "express";
import { RepliesController } from "../controllers/replies.controller";

const replyRoutes = Router();
const repliesController = new RepliesController();

replyRoutes.get("/", repliesController.index.bind(repliesController));
replyRoutes.get("/:id", repliesController.show.bind(repliesController));
replyRoutes.get("/by-ticket/:id", repliesController.getByTicketId.bind(repliesController));
replyRoutes.post("/", repliesController.create.bind(repliesController));
replyRoutes.put("/:id", repliesController.update.bind(repliesController));
replyRoutes.delete("/:id", repliesController.destroy.bind(repliesController));

export default replyRoutes;
