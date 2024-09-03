import { Router } from "express";
import { LeadController } from "../controllers/lead.controller";
import { LeadService } from '../services/lead.service';
import { LeadRepository } from "../repositories/lead.repository";

const leadRoutes = Router();
const leadRepository = new LeadRepository();
const leaveService = new LeadService(leadRepository);
const leadController = new LeadController(leaveService);

leadRoutes.get('/lead', leadController.index.bind(leadController));
leadRoutes.get('/lead/:id', leadController.show.bind(leadController));
leadRoutes.post('/lead', leadController.create.bind(leadController));
leadRoutes.put('/lead/:id', leadController.update.bind(leadController));
leadRoutes.delete('/lead/:id', leadController.delete.bind(leadController));
// leadRoutes.post('/lead/upload', leadController.uploadFile);
// leadRoutes.post('/lead-table', leadController.getLeadTable);

export default leadRoutes