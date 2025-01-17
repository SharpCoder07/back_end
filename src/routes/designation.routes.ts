import { DesignationRepository } from "../repositories/designation.repository";
import { DesignationService } from "../services/designation.service";
import { DesignationsController } from "../controllers/designations.controller";
import { Router  } from "express";
import { CheckJwt } from '../middlewares/check.jwt';

const designationRoutes = Router();

const designationsController = new DesignationsController();

designationRoutes.get("/designation",  designationsController.index.bind(designationsController));
designationRoutes.get("/designation/:id",  designationsController.show.bind(designationsController));
designationRoutes.post("/designation",  designationsController.create.bind(designationsController));
designationRoutes.put("/designation/:id",  designationsController.update.bind(designationsController));
designationRoutes.delete("/designation/:id",  designationsController.delete.bind(designationsController));
designationRoutes.get("/designation-list",  designationsController.designationList.bind(designationsController));

export default designationRoutes