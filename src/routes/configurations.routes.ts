import {ConfigurationsController} from "../controllers/configurations.controller";
import {Router} from "express";
import {ConfigurationService} from "../services/configurations.service";
import {ConfigurationRepository} from "../repositories/configurations.repository";
import { checkPermission } from "../middlewares/check.permission";

const configurationRoutes = Router();
const configurationRepository = new ConfigurationRepository();
const configurationService = new ConfigurationService(configurationRepository);
const configurationsController = new ConfigurationsController(configurationService);

configurationRoutes.get("/:name/:type/:id", checkPermission('configuration', 'read'), configurationsController.index.bind(configurationsController));
configurationRoutes.get("/:id", checkPermission('configuration', 'view'), configurationsController.show.bind(configurationsController));
configurationRoutes.post("/", checkPermission('configuration', 'write'), configurationsController.create.bind(configurationsController));
configurationRoutes.put("/:id", checkPermission('configuration', 'edit'), configurationsController.update.bind(configurationsController));
configurationRoutes.delete("/:id", checkPermission('configuration', 'delete'), configurationsController.delete.bind(configurationsController));
configurationRoutes.get("/", checkPermission('configuration', 'read'), configurationsController.findAll.bind(configurationsController));

export default configurationRoutes