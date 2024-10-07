import { Router } from "express";
import { AddressController } from "../controllers/address.controller";
import { CheckJwt } from "../middlewares/checkjwt";

const addressController = new AddressController();

const addressRoutes = Router();

addressRoutes.get("/:type-address/:id", CheckJwt.check, addressController.show.bind(addressController));
addressRoutes.post("/:type-address", CheckJwt.check, addressController.create.bind(addressController));
addressRoutes.put("/:type-address-update", CheckJwt.check, addressController.update.bind(addressController));
addressRoutes.delete("/:type-address/:id", CheckJwt.check, addressController.delete.bind(addressController));

export default addressRoutes