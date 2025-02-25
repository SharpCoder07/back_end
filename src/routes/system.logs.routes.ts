import { SystemLogsController } from "../controllers/system.logs.controller";
import { Router } from "express";
import { checkPermission } from "../middlewares/check.permission";

const systemLogsRoutes = Router();
const systemLogsController = new SystemLogsController();

systemLogsRoutes.get("/", checkPermission('system_log', 'read'), systemLogsController.index.bind(systemLogsController));
systemLogsRoutes.post("/", checkPermission('system_log', 'read'), systemLogsController.create.bind(systemLogsController));
systemLogsRoutes.put("/:id", checkPermission('system_log', 'read'), systemLogsController.update.bind(systemLogsController));
systemLogsRoutes.get("/:id", checkPermission('system_log', 'read'), systemLogsController.show.bind(systemLogsController));
systemLogsRoutes.delete("/:id", checkPermission('system_log', 'read'), systemLogsController.destroy.bind(systemLogsController));
systemLogsRoutes.get("/:type/:id", checkPermission('system_log', 'read'), systemLogsController.findByTypeAndTypeId.bind(systemLogsController));

export default systemLogsRoutes;