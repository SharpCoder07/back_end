import { Router } from "express";
import { IndustryTypesController } from "../controllers/industry.types.controller";
import { checkPermission } from "../middlewares/check.permission";

const industryTypeRoutes = Router();
const industryTypeController = new IndustryTypesController();

industryTypeRoutes.get("/", checkPermission('industry-type', 'read'), industryTypeController.getAll);
industryTypeRoutes.get("/list", checkPermission('industry-type', ''), industryTypeController.industryTypeList);
industryTypeRoutes.get("/:id", checkPermission('industry-type', 'view'), industryTypeController.show);
industryTypeRoutes.post("/", checkPermission('industry-type', 'write'), industryTypeController.create);
industryTypeRoutes.put("/:id", checkPermission('industry-type', 'edit'), industryTypeController.update);
industryTypeRoutes.delete("/:id", checkPermission('industry-type', 'delete'), industryTypeController.delete);

export default industryTypeRoutes;