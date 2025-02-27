import { Router } from "express";

import { LocationsController } from "../controllers/locations.controller";

const locationsController = new LocationsController();

const locationRoutes = Router();

locationRoutes.get("/countries", locationsController.countries.bind(locationsController));
locationRoutes.get(":id/states/", locationsController.states.bind(locationsController));
locationRoutes.get(":id/cities/", locationsController.cities.bind(locationsController));

export default locationRoutes;
