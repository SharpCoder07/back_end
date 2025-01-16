import { Router } from "express";
import { ProfilingsController } from '../controllers/profilings.controller';
import multer from "multer";
import path from "path";
import { metadata } from "../middlewares/metadata";
import { CheckJwt } from "../middlewares/check.jwt";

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

profilingRoutes.get('/profiling', profilingsController.index.bind(profilingsController));
profilingRoutes.get('/profiling/:id', profilingsController.show.bind(profilingsController));
profilingRoutes.post('/profiling', profilingsController.create.bind(profilingsController));
profilingRoutes.put('/profiling/:id', profilingsController.update.bind(profilingsController));
profilingRoutes.delete('/profiling/:id', profilingsController.delete.bind(profilingsController));
profilingRoutes.post('/profiling/upload', upload.single('file'),  metadata, CheckJwt.check, profilingsController.uploadFile.bind(profilingsController));
profilingRoutes.post('/profiling-change-status/:id', profilingsController.changeStatus.bind(profilingsController));
profilingRoutes.post('/profiling/assign/:id', profilingsController.assignProfilingToUser.bind(profilingsController));

export default profilingRoutes;
