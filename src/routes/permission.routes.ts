import { Router } from "express";
import { PermissionsController } from "../controllers/permissions.controller";

const permissionRoutes = Router();

const permissionsController = new PermissionsController();

permissionRoutes.get('/', permissionsController.get.bind(permissionsController));
permissionRoutes.get('/:id', permissionsController.getById.bind(permissionsController));
permissionRoutes.post('/', permissionsController.store.bind(permissionsController));
permissionRoutes.put('/:id', permissionsController.update.bind(permissionsController));
permissionRoutes.delete('/:id', permissionsController.destroy.bind(permissionsController));
export default permissionRoutes;