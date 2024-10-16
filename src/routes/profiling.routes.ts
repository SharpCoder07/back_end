import { Router } from "express";
import { ProfilingsController } from '../controllers/profilings.controller';
import { ProfilingService } from "../services/profiling.service";
import { ProfilingRepository } from "../repositories/profiling.repository";
import multer from "multer";
import path from "path";
import { CheckJwt } from '../middlewares/checkjwt';

const profilingRoutes = Router();

const profilingRepository = new ProfilingRepository();
const profilingService = new ProfilingService(profilingRepository);
const profilingsController = new ProfilingsController(profilingService);

const storage = multer.diskStorage({
    destination: function (req: any, file: any, cb: (arg0: null, arg1: string) => void) {
      cb(null, path.join(__dirname, '..', 'public', 'uploads'))
    },

    filename: function (req: any, file: { originalname: any; }, cb: (arg0: null, arg1: any) => void) {
      cb(null, file.originalname)
    }
  });

  const upload = multer({ storage: storage });

profilingRoutes.get('/profiling', CheckJwt.check, profilingsController.index.bind(profilingsController));
profilingRoutes.get('/profiling/:id', CheckJwt.check, profilingsController.show.bind(profilingsController));
profilingRoutes.post('/profiling', CheckJwt.check, profilingsController.create.bind(profilingsController));
profilingRoutes.put('/profiling/:id', CheckJwt.check, profilingsController.update.bind(profilingsController));
profilingRoutes.delete('/profiling/:id', CheckJwt.check, profilingsController.delete.bind(profilingsController));
profilingRoutes.post('/profiling/upload', CheckJwt.check, upload.single('file'), profilingsController.uploadFile.bind(profilingsController));
profilingRoutes.get('/profilng-change-status/:id', CheckJwt.check, profilingsController.changeStatus.bind(profilingsController));

export default profilingRoutes;
