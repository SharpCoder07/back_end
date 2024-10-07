import {ConfigurationController} from "../controllers/configurations.controller";
import {Router} from "express";
import {ConfigurationService} from "../services/configurations.service";
import {ConfigurationRepository} from "../repositories/configurations.repository";
import { CheckJwt } from "../middlewares/checkjwt";

const configurationRoutes = Router();
const configurationRepository = new ConfigurationRepository();
const configurationService = new ConfigurationService(configurationRepository);
const configurationController = new ConfigurationController(configurationService);

configurationRoutes.get("/configurations/:name/:type/:id", CheckJwt.check, configurationController.index.bind(configurationController));
configurationRoutes.get("/configurations/:id", CheckJwt.check, configurationController.show.bind(configurationController));
configurationRoutes.post("/configurations", CheckJwt.check, configurationController.create.bind(configurationController));
configurationRoutes.put("/configurations/:id", CheckJwt.check, configurationController.update.bind(configurationController));
configurationRoutes.delete("/configurations/:id", CheckJwt.check, configurationController.delete.bind(configurationController));
configurationRoutes.post("/configurations-table", CheckJwt.check, configurationController.getConfigurationTable.bind(configurationController));

export default configurationRoutes