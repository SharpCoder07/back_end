import { Router } from "express";
import { LeadsController } from "../controllers/leads.controller";
import { LeadService } from '../services/lead.service';
import { LeadRepository } from "../repositories/lead.repository";
import multer from 'multer';
import path from "path";
import { CheckJwt } from "../middlewares/checkjwt";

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

leadRoutes.get('/lead', CheckJwt.check, leadsController.index.bind(leadsController));
leadRoutes.get('/lead/:id',CheckJwt.check, leadsController.show.bind(leadsController));
leadRoutes.post('/lead',CheckJwt.check, leadsController.create.bind(leadsController));
leadRoutes.put('/lead/:id', CheckJwt.check, leadsController.update.bind(leadsController));
leadRoutes.delete('/lead/:id', CheckJwt.check, leadsController.delete.bind(leadsController));
leadRoutes.post('/lead/upload',CheckJwt.check, upload.single('file'), leadsController.uploadFile.bind(leadsController));

export default leadRoutes