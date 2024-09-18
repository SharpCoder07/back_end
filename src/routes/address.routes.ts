import { Router } from "express";
import { AddressController } from "../controllers/address.controller";

const addressController = new AddressController();

const addressRoutes = Router();

addressRoutes.get("/:type-address/:id", addressController.show.bind(addressController));
addressRoutes.post("/:type-address", addressController.create.bind(addressController));
addressRoutes.put("/:type-address-update", addressController.update.bind(addressController));
addressRoutes.delete("/:type-address/:id", addressController.delete.bind(addressController));

export default addressRoutes