import { SystemLogsController } from "../controllers/system.logs.controller";
import { Router } from "express";

const systemLogsRoutes = Router();
const systemLogsController = new SystemLogsController();

systemLogsRoutes.get("/system-logs", systemLogsController.index.bind(systemLogsController));

export default systemLogsRoutes;