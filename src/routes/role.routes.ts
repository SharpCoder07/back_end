import { Router } from "express";
import { RolesController } from "../controllers/roles.controller";
import { checkPermission } from "../middlewares/check.permission";

const roleRoutes = Router();
const rolesController = new RolesController();

roleRoutes.get('/', checkPermission('role', 'read'), rolesController.get);
roleRoutes.get('/list', checkPermission('role', 'read'), rolesController.list);
roleRoutes.post('/', checkPermission('role', 'write'), rolesController.store );
roleRoutes.put('/:id', checkPermission('role', 'edit'), rolesController.update );
roleRoutes.delete('/:id', checkPermission('role', 'delete'), rolesController.delete );

export default roleRoutes;
