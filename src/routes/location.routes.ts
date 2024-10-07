import { Router } from "express";

import { LocationController } from "../controllers/location.controller";

const locationController = new LocationController();

const locationRoutes = Router();

// locationRoutes.get("/countries", locationController.countries.bind(locationController));
// locationRoutes.get("/states/:id", locationController.states.bind(locationController));
// locationRoutes.get("/cities/:id", locationController.cities.bind(locationController));

export default locationRoutes;
