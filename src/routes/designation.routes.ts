import { DesignationRepository } from "../repositories/designation.repository";
import { DesignationService } from "../services/designation.service";
import { DesignationController } from "../controllers/designation.controller";
import { Router  } from "express";

const designationRoutes = Router();

const designationRepository = new DesignationRepository();
const designationService = new DesignationService(designationRepository);
const designationController = new DesignationController(designationService);

designationRoutes.get("/designation", designationController.index.bind(designationController));
designationRoutes.get("/designation/:id", designationController.show.bind(designationController));
designationRoutes.post("/designation", designationController.create.bind(designationController));
designationRoutes.put("/designation/:id", designationController.update.bind(designationController));
designationRoutes.delete("/designation/:id", designationController.delete.bind(designationController));
designationRoutes.post("/designation-table", designationController.getDesignationTable.bind(designationController));
designationRoutes.get("/designation-list/:company_id", designationController.designationList.bind(designationController));

export default designationRoutes