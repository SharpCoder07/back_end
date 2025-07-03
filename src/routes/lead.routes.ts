import { Router } from "express";
import { LeadsController } from "../controllers/leads.controller";
import { CheckJwt } from "../middlewares/check.jwt";
import configureMulter from "../utils/file.uploader.helper";
import { metadata } from "../middlewares/metadata";
import multer from "multer";
import { checkPermission } from "../middlewares/check.permission";


const leadRoutes = Router();
const leadsController = new LeadsController();

const upload = multer({ storage: multer.memoryStorage() });


leadRoutes.get('/list', leadsController.getList);
leadRoutes.get('/list/company', leadsController.getCompanies);
leadRoutes.get('/', checkPermission('lead', 'read'), leadsController.index.bind(leadsController));
leadRoutes.get('/:id', checkPermission('lead', 'view'), leadsController.show.bind(leadsController));
leadRoutes.post('/', checkPermission('lead', 'write'), leadsController.create.bind(leadsController));
leadRoutes.put('/:id', checkPermission('lead', 'edit'), leadsController.update.bind(leadsController));
leadRoutes.delete('/:id', checkPermission('lead', 'delete'), leadsController.delete.bind(leadsController));
leadRoutes.post('/upload', upload.single('file'), metadata, CheckJwt.check, checkPermission('lead', 'import'), leadsController.uploadFile.bind(leadsController));
leadRoutes.post('/assign/:id', checkPermission('lead', 'assign'), leadsController.assignLeadToUser.bind(leadsController));
leadRoutes.post('/fv_assign/:id', checkPermission('lead', 'fv_assign'), leadsController.fvAssignLeadToUser.bind(leadsController));
leadRoutes.post('/change/status/:id', checkPermission('lead', 'change_field'), leadsController.changeStatus.bind(leadsController));
leadRoutes.get('/dynamic/list', leadsController.getListByField);
leadRoutes.post('/export/:id?', leadsController.export);

export default leadRoutes