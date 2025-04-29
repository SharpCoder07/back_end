import { SystemLogsController } from "../controllers/system.logs.controller";
import { Router } from "express";
import { checkPermission } from "../middlewares/check.permission";

const systemLogsRoutes = Router();
const systemLogsController = new SystemLogsController();

systemLogsRoutes.get("/", systemLogsController.index.bind(systemLogsController));
systemLogsRoutes.post("/", systemLogsController.create.bind(systemLogsController));
systemLogsRoutes.put("/:id", systemLogsController.update.bind(systemLogsController));
systemLogsRoutes.get("/:id", systemLogsController.show.bind(systemLogsController));
systemLogsRoutes.delete("/:id", systemLogsController.destroy.bind(systemLogsController));
systemLogsRoutes.get("/:type/:id", systemLogsController.findByTypeAndTypeId.bind(systemLogsController));

export default systemLogsRoutes;