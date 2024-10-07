import { Router } from "express";
import { ProfilingController } from '../controllers/profiling.controller';
import { ProfilingService } from "../services/profiling.service";
import { ProfilingRepository } from "../repositories/profiling.repository";
import multer from "multer";
import path from "path";
import { CheckJwt } from "../middlewares/checkjwt";

const profilingRoutes = Router();

const profilingRepository = new ProfilingRepository();
const profilingService = new ProfilingService(profilingRepository);
const profilingController = new ProfilingController(profilingService);

const storage = multer.diskStorage({
    destination: function (req: any, file: any, cb: (arg0: null, arg1: string) => void) {
      cb(null, path.join(__dirname, '..', 'public', 'uploads'))
    },

    filename: function (req: any, file: { originalname: any; }, cb: (arg0: null, arg1: any) => void) {
      cb(null, file.originalname)
    }
  });

  const upload = multer({ storage: storage });

profilingRoutes.get('/profiling', CheckJwt.check, profilingController.index.bind(profilingController));
profilingRoutes.get('/profiling/:id', CheckJwt.check, profilingController.show.bind(profilingController));
profilingRoutes.post('/profiling', CheckJwt.check, profilingController.create.bind(profilingController));
profilingRoutes.put('/profiling/:id', CheckJwt.check, profilingController.update.bind(profilingController));
profilingRoutes.delete('/profiling/:id', CheckJwt.check, profilingController.delete.bind(profilingController));
profilingRoutes.post('/profiling/upload', upload.single('file'), CheckJwt.check, profilingController.uploadFile.bind(profilingController));
profilingRoutes.post('/profiling-table', CheckJwt.check, profilingController.getProfilingTable.bind(profilingController));
profilingRoutes.get('/profilng-change-status/:id', CheckJwt.check, profilingController.changeStatus.bind(profilingController));

export default profilingRoutes;
