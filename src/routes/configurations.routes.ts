import {ConfigurationsController} from "../controllers/configurations.controller";
import {Router} from "express";
import {ConfigurationService} from "../services/configurations.service";
import {ConfigurationRepository} from "../repositories/configurations.repository";

const configurationRoutes = Router();
const configurationRepository = new ConfigurationRepository();
const configurationService = new ConfigurationService(configurationRepository);
const configurationsController = new ConfigurationsController(configurationService);

configurationRoutes.get("/configurations/:name/:type/:id", configurationsController.index.bind(configurationsController));
configurationRoutes.get("/configurations/:id", configurationsController.show.bind(configurationsController));
configurationRoutes.post("/configurations", configurationsController.create.bind(configurationsController));
configurationRoutes.put("/configurations/:id", configurationsController.update.bind(configurationsController));
configurationRoutes.delete("/configurations/:id", configurationsController.delete.bind(configurationsController));
configurationRoutes.post("/configurations-table", configurationsController.getConfigurationTable.bind(configurationsController));

export default configurationRoutes