import { CallLogsController } from "../controllers/calllogs.controller";
import { Router } from "express";

const callLogsRoutes = Router();
const callLogsController = new CallLogsController();

callLogsRoutes.get("/call-logs", callLogsController.index.bind(callLogsController));
callLogsRoutes.post("/call-logs", callLogsController.create.bind(callLogsController));
callLogsRoutes.put("/call-logs/:id", callLogsController.update.bind(callLogsController));
callLogsRoutes.get("/call-logs/:id", callLogsController.show.bind(callLogsController));
callLogsRoutes.delete("/call-logs/:id", callLogsController.destroy.bind(callLogsController));
callLogsRoutes.get("/call-logs/:type/:id", callLogsController.findByModule.bind(callLogsController));

export default callLogsRoutes;