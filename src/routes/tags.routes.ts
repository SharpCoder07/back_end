import { Router } from "express";
import { TagsController } from "../controllers/tags.controller";

const tagsRoutes = Router();
const tagsController = new TagsController();

tagsRoutes.get("/list", tagsController.list);
tagsRoutes.get("/", tagsController.getAll);
tagsRoutes.get("/:id", tagsController.get);
tagsRoutes.post("/", tagsController.create);
tagsRoutes.put("/:id", tagsController.update);
tagsRoutes.delete("/:id", tagsController.delete);

export default tagsRoutes;