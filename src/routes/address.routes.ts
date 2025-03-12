import { Router } from "express";
import { AddressesController } from "../controllers/addresses.controller";
import { checkPermission } from "../middlewares/check.permission";

const addressesController = new AddressesController();

const addressRoutes = Router({ mergeParams: true });

addressRoutes.get("/:id", checkPermission('address', 'view'), addressesController.show.bind(addressesController));
addressRoutes.get("/:company_id", checkPermission('address', 'read'), addressesController.getByCompanyId.bind(addressesController));
addressRoutes.post("/", checkPermission('address', 'write'), addressesController.create.bind(addressesController));
addressRoutes.put("/", checkPermission('address', 'edit'), addressesController.update.bind(addressesController));
addressRoutes.delete("/:id", checkPermission('address', 'delete'), addressesController.delete.bind(addressesController));

export default addressRoutes