import { Router } from "express";
import { CompanyTypesController } from "../controllers/company.types.controller";
import { checkPermission } from "../middlewares/check.permission";

const companyTypeRoutes = Router();
const companyTypeController = new CompanyTypesController();

companyTypeRoutes.get("/", checkPermission('company-type', 'read'), companyTypeController.getAll);
companyTypeRoutes.get("/list", checkPermission('company-type', ''), companyTypeController.companyTypeList);
companyTypeRoutes.get("/:id", checkPermission('company-type', 'view'), companyTypeController.show);
companyTypeRoutes.post("/", checkPermission('company-type', 'write'), companyTypeController.create);
companyTypeRoutes.put("/:id", checkPermission('company-type', 'edit'), companyTypeController.update);
companyTypeRoutes.delete("/:id", checkPermission('company-type', 'delete'), companyTypeController.delete);

export default companyTypeRoutes;