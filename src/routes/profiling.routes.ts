import { Router } from "express";
import { ProfilingsController } from '../controllers/profilings.controller';
import multer from "multer";
import path from "path";
import { metadata } from "../middlewares/metadata";
import { CheckJwt } from "../middlewares/check.jwt";
import { checkPermission } from "../middlewares/check.permission";
import fs from "fs";

const profilingRoutes = Router();

const profilingsController = new ProfilingsController();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // optional: 50MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      'text/csv',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    ];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only CSV or Excel files are allowed'));
    }
  },
});

profilingRoutes.get('/list/company', profilingsController.getCompanies.bind(profilingsController));
profilingRoutes.get('/', checkPermission('profiling', 'read'), profilingsController.index.bind(profilingsController));
profilingRoutes.get('/:id', checkPermission('profiling', 'view'), profilingsController.show.bind(profilingsController));
profilingRoutes.post('/', checkPermission('profiling', 'write'), profilingsController.create.bind(profilingsController));
profilingRoutes.put('/:id', checkPermission('profiling', 'edit'), profilingsController.update.bind(profilingsController));
profilingRoutes.delete('/:id', checkPermission('profiling', 'delete'), profilingsController.delete.bind(profilingsController));
profilingRoutes.post('/import', upload.single('file'), metadata, CheckJwt.check, checkPermission('profiling', 'import'), profilingsController.uploadFile.bind(profilingsController));
profilingRoutes.post('/change-status/:id', checkPermission('profiling', 'change_field'), profilingsController.changeStatus.bind(profilingsController));
profilingRoutes.post('/assign/:id', checkPermission('profiling', 'assign'), profilingsController.assignProfilingToUser.bind(profilingsController));
profilingRoutes.post('/fv_assign/:id', checkPermission('profiling', 'fv_assign'), profilingsController.fvAssignProfilingToUser.bind(profilingsController));
profilingRoutes.get('/dynamic/list', checkPermission('profiling', 'read'), profilingsController.getListByField);

export default profilingRoutes;