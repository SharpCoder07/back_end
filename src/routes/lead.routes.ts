import { Router } from "express";
import { LeadsController } from "../controllers/leads.controller";
import { CheckJwt } from "../middlewares/check.jwt";
import configureMulter from "../utils/file.uploader.helper";
import { metadata } from "../middlewares/metadata";
import multer from "multer";
import { checkPermission } from "../middlewares/check.permission";


const leadRoutes = Router();
const leadsController = new LeadsController();

// const uploadLead = configureMulter('leads', 2 * 1024 * 1024, ['text/csv', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel']);
const upload = multer({ storage: multer.memoryStorage() });


leadRoutes.get('/list', leadsController.getList);
leadRoutes.get('/', checkPermission('module', 'read'), leadsController.index.bind(leadsController));
leadRoutes.get('/:id', checkPermission('module', 'view'), leadsController.show.bind(leadsController));
leadRoutes.post('/', checkPermission('module', 'write'), leadsController.create.bind(leadsController));
leadRoutes.put('/:id', checkPermission('module', 'edit'), leadsController.update.bind(leadsController));
leadRoutes.delete('/:id', checkPermission('module', 'delete'), leadsController.delete.bind(leadsController));
leadRoutes.post('/upload', upload.single('file'), metadata, CheckJwt.check, checkPermission('module', 'upload'), leadsController.uploadFile.bind(leadsController));
leadRoutes.post('/assign/:id', checkPermission('module', 'assign'), leadsController.assignLeadToUser.bind(leadsController));
leadRoutes.post('/change/status/:id', checkPermission('module', 'change_field'), leadsController.changeStatus.bind(leadsController));
leadRoutes.get('/dynamic/list', leadsController.getListByField);

export default leadRoutes