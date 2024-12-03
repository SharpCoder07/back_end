import { Router } from "express";
import { LeadsController } from "../controllers/leads.controller";
import { LeadService } from '../services/lead.service';
import { LeadRepository } from "../repositories/lead.repository";
import multer from 'multer';
import path from "path";
import { CheckJwt } from "../middlewares/checkjwt";
import configureMulter from "../utils/file.uploader.helper";
import { metadata } from "../middlewares/metadata";

const leadRoutes = Router();
const leadRepository = new LeadRepository();
const leaveService = new LeadService(leadRepository);
const leadsController = new LeadsController(leaveService);

const uploadLead = configureMulter('leads', 2 * 1024 * 1024, ['text/csv', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel']);

leadRoutes.get('/',  leadsController.index.bind(leadsController));
leadRoutes.get('/:id', leadsController.show.bind(leadsController));
leadRoutes.post('/', leadsController.create.bind(leadsController));
leadRoutes.put('/:id',  leadsController.update.bind(leadsController));
leadRoutes.delete('/:id',  leadsController.delete.bind(leadsController));
leadRoutes.post('/upload', uploadLead.single('file'), metadata, CheckJwt.check, leadsController.uploadFile.bind(leadsController));
leadRoutes.post('/assign/:id', leadsController.assignLeadToUser.bind(leadsController));

export default leadRoutes