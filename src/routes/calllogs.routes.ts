import { CallLogsController } from "../controllers/calllogs.controller";
import { Router } from "express";
import { checkPermission } from "../middlewares/check.permission";

const callLogsRoutes = Router();
const callLogsController = new CallLogsController();

callLogsRoutes.get("/", callLogsController.index.bind(callLogsController));
callLogsRoutes.post("/", callLogsController.create.bind(callLogsController));
callLogsRoutes.put("/:id", callLogsController.update.bind(callLogsController));
callLogsRoutes.get("/:id", callLogsController.show.bind(callLogsController));
callLogsRoutes.delete("/:id", callLogsController.destroy.bind(callLogsController));
callLogsRoutes.get("/:type/:id", callLogsController.findByTypeAndTypeId.bind(callLogsController));

export default callLogsRoutes;