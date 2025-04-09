import { Router } from "express";
import { ProfilingsController } from '../controllers/profilings.controller';
import multer from "multer";
import path from "path";
import { metadata } from "../middlewares/metadata";
import { CheckJwt } from "../middlewares/check.jwt";
import { checkPermission } from "../middlewares/check.permission";

const profilingRoutes = Router();

const profilingsController = new ProfilingsController();

const storage = multer.diskStorage({
    destination: function (req: any, file: any, cb: (arg0: null, arg1: string) => void) {
      cb(null, path.join(__dirname, '..', 'public', 'uploads'))
    },

    filename: function (req: any, file: { originalname: any; }, cb: (arg0: null, arg1: any) => void) {
      cb(null, file.originalname)
    }
  });

  const upload = multer({ storage: storage });

profilingRoutes.get('/', checkPermission('profiling', 'read'), profilingsController.index.bind(profilingsController));
profilingRoutes.get('/:id', checkPermission('profiling', 'view'), profilingsController.show.bind(profilingsController));
profilingRoutes.post('/', checkPermission('profiling', 'write'), profilingsController.create.bind(profilingsController));
profilingRoutes.put('/:id', checkPermission('profiling', 'edit'), profilingsController.update.bind(profilingsController));
profilingRoutes.delete('/:id', checkPermission('profiling', 'delete'), profilingsController.delete.bind(profilingsController));
profilingRoutes.post('/upload', upload.single('file'), metadata, CheckJwt.check, checkPermission('profiling', 'upload'), profilingsController.uploadFile.bind(profilingsController));
profilingRoutes.post('/change-status/:id', checkPermission('profiling', 'change_field'), profilingsController.changeStatus.bind(profilingsController));
profilingRoutes.post('/assign/:id', checkPermission('profiling', 'assign'), profilingsController.assignProfilingToUser.bind(profilingsController));
profilingRoutes.get('/dynamic/list', checkPermission('profiling', 'read'), profilingsController.getListByField);

export default profilingRoutes;