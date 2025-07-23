import { Router } from "express";
import { FieldVisitsController } from "../controllers/field.visits.controller";
import { checkPermission } from '../middlewares/check.permission';

const fieldVisitRoutes = Router();
const fieldVisitsController = new FieldVisitsController();

fieldVisitRoutes.get("/", checkPermission('field_visit', 'read'), fieldVisitsController.index);
fieldVisitRoutes.get("/:id", checkPermission('field_visit', 'view'), fieldVisitsController.show);
fieldVisitRoutes.get("/user/:id", checkPermission ('field_visit', 'read'), fieldVisitsController.getByUserId);
fieldVisitRoutes.post("/", checkPermission('field_visit', 'write'), fieldVisitsController.create);
fieldVisitRoutes.put("/:id", checkPermission('field_visit', 'edit'), fieldVisitsController.update);
fieldVisitRoutes.delete("/:id",checkPermission('field_visit', 'delete'), fieldVisitsController.delete);
fieldVisitRoutes.post('/assign/:id', checkPermission('field_visit', 'assign'), fieldVisitsController.assign);
fieldVisitRoutes.post('/change/status/:id', checkPermission('field_visit', 'change_field'), fieldVisitsController.changeStatus);
fieldVisitRoutes.get('/dynamic/list', checkPermission('field_visit', 'read'), fieldVisitsController.getListByField);
fieldVisitRoutes.get('/customer/:id', checkPermission('field_visit', 'read'), fieldVisitsController.getByCustomerId);
fieldVisitRoutes.post('/add/coworker/:id', checkPermission('field_visit', 'assign'), fieldVisitsController.assignCoworker);



export default fieldVisitRoutes;