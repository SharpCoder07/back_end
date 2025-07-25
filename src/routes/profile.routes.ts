import { Router } from "express";
import { ProfilesController } from "../controllers/profiles.controller";
import { checkPermission } from "../middlewares/check.permission";

const profileRoutes = Router();
const profilesController = new ProfilesController();

profileRoutes.get("/", checkPermission('profile', 'read'), profilesController.getAll);
profileRoutes.get("/:id", checkPermission('profile', 'view'), profilesController.show);
profileRoutes.get("/user/:id", checkPermission('profile', 'view'), profilesController.getByUserId);
profileRoutes.post("/", checkPermission('profile', 'write'), profilesController.create);
profileRoutes.put("/:id", checkPermission('profile', 'edit'), profilesController.update);
profileRoutes.delete("/:id", checkPermission('profile', 'delete'), profilesController.delete);

export default profileRoutes;