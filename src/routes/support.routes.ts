import { Router } from "express";
import { SupportsController } from "../controllers/supports.controller";

const supportsController = new SupportsController();
const supportRoutes = Router();

supportRoutes.get('/', supportsController.index.bind(supportsController));
supportRoutes.get('/:id', supportsController.show.bind(supportsController));
supportRoutes.post('/', supportsController.store.bind(supportsController));
supportRoutes.put('/:id', supportsController.update.bind(supportsController));
supportRoutes.delete('/:id', supportsController.destroy.bind(supportsController));
supportRoutes.get('/:id/by-customer', supportsController.fetchByCustomerId.bind(supportsController));
supportRoutes.post('/change/:field/:id', supportsController.changeStatusOrPriority.bind(supportsController));
supportRoutes.post('/change-assignee/:id', supportsController.changeAssignee.bind(supportsController));


export default supportRoutes;
