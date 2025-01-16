import { SystemLogsController } from "../controllers/system.logs.controller";
import { Router } from "express";

const systemLogsRoutes = Router();
const systemLogsController = new SystemLogsController();

systemLogsRoutes.get("/system-logs", systemLogsController.index.bind(systemLogsController));
systemLogsRoutes.post("/system-logs", systemLogsController.create.bind(systemLogsController));
systemLogsRoutes.put("/system-logs/:id", systemLogsController.update.bind(systemLogsController));
systemLogsRoutes.get("/system-logs/:id", systemLogsController.show.bind(systemLogsController));
systemLogsRoutes.delete("/system-logs/:id", systemLogsController.destroy.bind(systemLogsController));
systemLogsRoutes.get("/system-logs/:type/:id", systemLogsController.findByTypeAndTypeId.bind(systemLogsController));

export default systemLogsRoutes;