import { Router } from "express";
import { LeadController } from "../controllers/lead.controller";
import { LeadService } from '../services/lead.service';
import { LeadRepository } from "../repositories/lead.repository";
import multer from 'multer';
import path from "path";
import { CheckJwt } from "../middlewares/checkjwt";

const leadRoutes = Router();
const leadRepository = new LeadRepository();
const leaveService = new LeadService(leadRepository);
const leadController = new LeadController(leaveService);

const storage = multer.diskStorage({
    destination: function (req: any, file: any, cb: (arg0: null, arg1: string) => void) {
      cb(null, path.join(__dirname, '..', 'public', 'uploads'))
    },

    filename: function (req: any, file: { originalname: any; }, cb: (arg0: null, arg1: any) => void) {
      cb(null, file.originalname)
    }
});

  const upload = multer({ storage: storage });

leadRoutes.get('/lead', CheckJwt.check, leadController.index.bind(leadController));
leadRoutes.get('/lead/:id', CheckJwt.check, leadController.show.bind(leadController));
leadRoutes.post('/lead', CheckJwt.check, leadController.create.bind(leadController));
leadRoutes.put('/lead/:id', CheckJwt.check, leadController.update.bind(leadController));
leadRoutes.delete('/lead/:id', CheckJwt.check, leadController.delete.bind(leadController));
leadRoutes.post('/lead/upload', upload.single('file'), CheckJwt.check, leadController.uploadFile.bind(leadController));
leadRoutes.post('/lead-table', CheckJwt.check, leadController.getLeadTable.bind(leadController));

export default leadRoutes