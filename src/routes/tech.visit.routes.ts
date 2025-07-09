import { Router } from "express";
import { TechVisitsController } from "../controllers/tech.visits.controller";
import { checkPermission } from "../middlewares/check.permission";

const techVisitRoutes = Router();
const techVisitsController = new TechVisitsController();

techVisitRoutes.get('/', checkPermission('tech_visit', 'read'),  techVisitsController.getAll);
techVisitRoutes.get('/:id', checkPermission('tech_visit', 'view'),  techVisitsController.get);
techVisitRoutes.post('/', checkPermission('tech_visit', 'write'),  techVisitsController.create);
techVisitRoutes.put('/:id', checkPermission('tech_visit', 'edit'),  techVisitsController.update);
techVisitRoutes.delete('/:id', checkPermission('tech_visit', 'delete'),  techVisitsController.delete);
techVisitRoutes.get('/customer/:id', checkPermission('tech_visit', 'read'), techVisitsController.getByCustomerId);
techVisitRoutes.patch('/:id/approval', checkPermission('tech_visit', 'read'), techVisitsController.approval);


export default techVisitRoutes