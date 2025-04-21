import { DesignationRepository } from "../repositories/designation.repository";
import { DesignationService } from "../services/designation.service";
import { DesignationsController } from "../controllers/designations.controller";
import { Router  } from "express";
import { CheckJwt } from '../middlewares/check.jwt';
import { checkPermission } from "../middlewares/check.permission";

const designationRoutes = Router();

const designationsController = new DesignationsController();

designationRoutes.get("/list/:id?", checkPermission('designation', 'read'), designationsController.designationList.bind(designationsController));
designationRoutes.get("/", checkPermission('designation', 'read'), designationsController.index.bind(designationsController));
designationRoutes.get("/:id", checkPermission('designation', 'view'), designationsController.show.bind(designationsController));
designationRoutes.post("/", checkPermission('designation', 'write'), designationsController.create.bind(designationsController));
designationRoutes.put("/:id", checkPermission('designation', 'edit'), designationsController.update.bind(designationsController));
designationRoutes.delete("/:id", checkPermission('designation', 'delete'), designationsController.delete.bind(designationsController));

export default designationRoutes