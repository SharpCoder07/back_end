import { Router } from "express";

import { LocationController } from "../controllers/location.controller";
import { CheckJwt } from "../middlewares/checkjwt";

const locationController = new LocationController();

const locationRoutes = Router();

locationRoutes.get("/countries", CheckJwt.check, locationController.countries.bind(locationController));
locationRoutes.get("/states/:id", CheckJwt.check, locationController.states.bind(locationController));
// locationRoutes.get("/cities/:id", CheckJwt.check, locationController.cities.bind(locationController));

export default locationRoutes;
