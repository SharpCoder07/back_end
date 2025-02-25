import { Router } from "express";
import { PermissionsController } from "../controllers/permissions.controller";
import { checkPermission } from "../middlewares/check.permission";

const permissionRoutes = Router();

const permissionsController = new PermissionsController();

permissionRoutes.get('/', checkPermission('permission', 'read'), permissionsController.get.bind(permissionsController));
permissionRoutes.get('/:id', checkPermission('permission', 'view'), permissionsController.getById.bind(permissionsController));
permissionRoutes.post('/', checkPermission('permission', 'write'), permissionsController.store.bind(permissionsController));
permissionRoutes.put('/:id', checkPermission('permission', 'edit'), permissionsController.update.bind(permissionsController));
permissionRoutes.delete('/:id', checkPermission('permission', 'delete'), permissionsController.destroy.bind(permissionsController));
export default permissionRoutes;