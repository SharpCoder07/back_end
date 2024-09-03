import { Router } from "express";
import { LeadController } from "../controllers/lead.controller";

const leadRoutes = Router();
const leadController = new LeadController();

leadRoutes.get('/lead', leadController.index);
leadRoutes.get('/lead/:id', leadController.show);
leadRoutes.post('/lead', leadController.create);
leadRoutes.put('/lead/:id', leadController.update);
leadRoutes.delete('/lead/:id', leadController.delete);
// leadRoutes.post('/lead/upload', leadController.uploadFile);
// leadRoutes.post('/lead-table', leadController.getLeadTable);

export default leadRoutes