import { Router } from "express";
import { VendorsController } from "../controllers/vendors.controller";

const vendorRoutes = Router();
const vendorsController = new VendorsController();

vendorRoutes.get('/list', vendorsController.vendorList.bind(vendorsController));

export default vendorRoutes;