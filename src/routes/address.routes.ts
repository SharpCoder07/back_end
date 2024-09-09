import { Router } from "express";
import { AddressController } from "../controllers/address.controller";
import { AddressRepository } from "../repositories/address.repository";
import { AddressService } from "../services/address.service";

const addressController = new AddressController(new AddressService());

const addressRoutes = Router();

addressRoutes.get("/:type-address/:id", addressController.show.bind(addressController));
addressRoutes.post("/:type-address", addressController.create.bind(addressController));
addressRoutes.put("/:type-address/:id", addressController.update.bind(addressController));
addressRoutes.delete("/:type-address/:id", addressController.delete.bind(addressController));

export default addressRoutes