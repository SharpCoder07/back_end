import { Router } from "express";
import { LeadsController } from "../controllers/leads.controller";
import { LeadService } from '../services/lead.service';
import { LeadRepository } from "../repositories/lead.repository";
import multer from 'multer';
import path from "path";

const leadRoutes = Router();
const leadRepository = new LeadRepository();
const leaveService = new LeadService(leadRepository);
const leadsController = new LeadsController(leaveService);

const storage = multer.diskStorage({
    destination: function (req: any, file: any, cb: (arg0: null, arg1: string) => void) {
      cb(null, path.join(__dirname, '..', 'public', 'uploads'))
    },

    filename: function (req: any, file: { originalname: any; }, cb: (arg0: null, arg1: any) => void) {
      cb(null, file.originalname)
    }
});

  const upload = multer({ storage: storage });

leadRoutes.get('/lead', leadsController.index.bind(leadsController));
leadRoutes.get('/lead/:id', leadsController.show.bind(leadsController));
leadRoutes.post('/lead', leadsController.create.bind(leadsController));
leadRoutes.put('/lead/:id', leadsController.update.bind(leadsController));
leadRoutes.delete('/lead/:id', leadsController.delete.bind(leadsController));
leadRoutes.post('/lead/upload', upload.single('file'), leadsController.uploadFile.bind(leadsController));
leadRoutes.post('/lead-table', leadsController.getLeadTable.bind(leadsController));

export default leadRoutes