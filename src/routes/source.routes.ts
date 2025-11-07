import { Router } from "express";
import { SourceController } from "../controllers/source.controller";
import { checkPermission } from "../middlewares/check.permission";

const sourceRoutes = Router();
const sourceController = new SourceController();

sourceRoutes.get("/", checkPermission('source', 'read'), sourceController.getAll);
sourceRoutes.get("/list", checkPermission('source', ''), sourceController.sourceList);
sourceRoutes.get("/:id", checkPermission('source', 'view'), sourceController.show);
sourceRoutes.post("/", checkPermission('source', 'write'), sourceController.create);
sourceRoutes.put("/:id", checkPermission('source', 'edit'), sourceController.update);
sourceRoutes.delete("/:id", checkPermission('source', 'delete'), sourceController.delete);

export default sourceRoutes; 