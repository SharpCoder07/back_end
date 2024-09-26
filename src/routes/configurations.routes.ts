import {ConfigurationController} from "../controllers/configurations.controller";
import {Router} from "express";
import {ConfigurationService} from "../services/configurations.service";
import {ConfigurationRepository} from "../repositories/configurations.repository";

const configurationRoutes = Router();
const configurationRepository = new ConfigurationRepository();
const configurationService = new ConfigurationService(configurationRepository);
const configurationController = new ConfigurationController(configurationService);

configurationRoutes.get("/configurations", configurationController.index.bind(configurationController));
configurationRoutes.get("/configurations/:id", configurationController.show.bind(configurationController));
configurationRoutes.post("/configurations", configurationController.create.bind(configurationController));
configurationRoutes.put("/configurations/:id", configurationController.update.bind(configurationController));
configurationRoutes.delete("/configurations/:id", configurationController.delete.bind(configurationController));
configurationRoutes.post("/configurations-table", configurationController.getConfigurationTable.bind(configurationController));
configurationRoutes.get("/modules-get", configurationController.getConfigurationByModules.bind(configurationController));

export default configurationRoutes