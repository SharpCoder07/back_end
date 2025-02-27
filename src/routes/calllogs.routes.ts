import { CallLogsController } from "../controllers/calllogs.controller";
import { Router } from "express";
import { checkPermission } from "../middlewares/check.permission";

const callLogsRoutes = Router();
const callLogsController = new CallLogsController();

callLogsRoutes.get("/", checkPermission('call_log', 'read'), callLogsController.index.bind(callLogsController));
callLogsRoutes.post("/", checkPermission('call_log', 'write'), callLogsController.create.bind(callLogsController));
callLogsRoutes.put("/:id", checkPermission('call_log', 'edit'), callLogsController.update.bind(callLogsController));
callLogsRoutes.get("/:id", checkPermission('call_log', 'view'), callLogsController.show.bind(callLogsController));
callLogsRoutes.delete("/:id", checkPermission('call_log', 'delete'), callLogsController.destroy.bind(callLogsController));
callLogsRoutes.get("/:type/:id", checkPermission('call_log', 'read'), callLogsController.findByTypeAndTypeId.bind(callLogsController));

export default callLogsRoutes;