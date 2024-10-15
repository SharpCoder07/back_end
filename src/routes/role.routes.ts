import { Router } from "express";
import { RolesController } from "../controllers/roles.controller";

const roleRoutes = Router();
const rolesController = new RolesController();

roleRoutes.get('/', rolesController.get);
roleRoutes.post('/', rolesController.store );
roleRoutes.put('/:id', rolesController.update );

export default roleRoutes;
