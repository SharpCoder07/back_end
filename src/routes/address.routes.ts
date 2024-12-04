import { Router } from "express";
import { AddressesController } from "../controllers/addresses.controller";

const addressesController = new AddressesController();

const addressRoutes = Router();

addressRoutes.get("/:type-address/:id", addressesController.show.bind(addressesController));
addressRoutes.get("/:type-address/:company_id", addressesController.getByCompanyId.bind(addressesController));
addressRoutes.post("/:type-address", addressesController.create.bind(addressesController));
addressRoutes.put("/:type-address", addressesController.update.bind(addressesController));
addressRoutes.delete("/:type-address/:id", addressesController.delete.bind(addressesController));

export default addressRoutes