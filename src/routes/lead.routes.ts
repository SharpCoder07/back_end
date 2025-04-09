import { Router } from "express";
import { LeadsController } from "../controllers/leads.controller";
import { CheckJwt } from "../middlewares/check.jwt";
import configureMulter from "../utils/file.uploader.helper";
import { metadata } from "../middlewares/metadata";
import multer from "multer";


const leadRoutes = Router();
const leadsController = new LeadsController();

// const uploadLead = configureMulter('leads', 2 * 1024 * 1024, ['text/csv', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel']);
const upload = multer({ storage: multer.memoryStorage() });


leadRoutes.get('/list', leadsController.getList);
leadRoutes.get('/',  leadsController.index.bind(leadsController));
leadRoutes.get('/:id', leadsController.show.bind(leadsController));
leadRoutes.post('/', leadsController.create.bind(leadsController));
leadRoutes.put('/:id',  leadsController.update.bind(leadsController));
leadRoutes.delete('/:id',  leadsController.delete.bind(leadsController));
leadRoutes.post('/upload', upload.single('file'), metadata, CheckJwt.check, leadsController.uploadFile.bind(leadsController));
leadRoutes.post('/assign/:id', leadsController.assignLeadToUser.bind(leadsController));
leadRoutes.post('/change/status/:id', leadsController.changeStatus.bind(leadsController));
leadRoutes.get('/dynamic/list', leadsController.getListByField);

export default leadRoutes