import { DesignationRepository } from "../repositories/designation.repository";
import { DesignationService } from "../services/designation.service";
import { DesignationController } from "../controllers/designation.controller";
import { Router  } from "express";
import { CheckJwt } from "../middlewares/checkjwt";

const designationRoutes = Router();

const designationRepository = new DesignationRepository();
const designationService = new DesignationService(designationRepository);
const designationController = new DesignationController(designationService);

designationRoutes.get("/designation", CheckJwt.check, designationController.index.bind(designationController));
designationRoutes.get("/designation/:id", CheckJwt.check, designationController.show.bind(designationController));
designationRoutes.post("/designation", CheckJwt.check, designationController.create.bind(designationController));
designationRoutes.put("/designation/:id", CheckJwt.check, designationController.update.bind(designationController));
designationRoutes.delete("/designation/:id", CheckJwt.check, designationController.delete.bind(designationController));
designationRoutes.post("/designation-table", CheckJwt.check, designationController.getDesignationTable.bind(designationController));
designationRoutes.get("/designation-list", CheckJwt.check, designationController.designationList.bind(designationController));

export default designationRoutes