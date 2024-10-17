import { DesignationRepository } from "../repositories/designation.repository";
import { DesignationService } from "../services/designation.service";
import { DesignationsController } from "../controllers/designations.controller";
import { Router  } from "express";
import { CheckJwt } from '../middlewares/checkjwt';

const designationRoutes = Router();

const designationRepository = new DesignationRepository();
const designationService = new DesignationService(designationRepository);
const designationsController = new DesignationsController(designationService);

designationRoutes.get("/designation", CheckJwt.check, designationsController.index.bind(designationsController));
designationRoutes.get("/designation/:id", CheckJwt.check, designationsController.show.bind(designationsController));
designationRoutes.post("/designation", CheckJwt.check, designationsController.create.bind(designationsController));
designationRoutes.put("/designation/:id", CheckJwt.check, designationsController.update.bind(designationsController));
designationRoutes.delete("/designation/:id", CheckJwt.check, designationsController.delete.bind(designationsController));
designationRoutes.get("/designation-list", CheckJwt.check, designationsController.designationList.bind(designationsController));

export default designationRoutes