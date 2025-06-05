import { Router } from "express";
import { FieldVisitsController } from "../controllers/field.visits.controller";

const fieldVisitRoutes = Router();
const fieldVisitsController = new FieldVisitsController();

fieldVisitRoutes.get("/", fieldVisitsController.index);
fieldVisitRoutes.get("/:id", fieldVisitsController.show);
fieldVisitRoutes.get("/user/:id", fieldVisitsController.getByUserId);
fieldVisitRoutes.post("/", fieldVisitsController.create);
fieldVisitRoutes.put("/:id", fieldVisitsController.update);
fieldVisitRoutes.delete("/:id", fieldVisitsController.delete);

export default fieldVisitRoutes;