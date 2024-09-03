import { Router } from "express";
import { ProfilingController } from '../controllers/profiling.controller';
import { ProfilingService } from "../services/profiling.service";
import { ProfilingRepository } from "../repositories/profiling.repository";
import multer from 'multer';
import path from "path";

const profilingRouter = Router();

const profilingRepository = new ProfilingRepository();
const profilingService = new ProfilingService(profilingRepository);
const profilingController = new ProfilingController(profilingService);

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, path.join(__dirname, '..', 'public', 'uploads'))
    },

    filename: function (req, file, cb) {
      cb(null, file.originalname)
    }
  });

  const upload = multer({ storage: storage });

profilingRouter.get('/profiling', profilingController.index.bind(profilingController));
profilingRouter.get('/profiling/:id', profilingController.show.bind(profilingController));
profilingRouter.post('/profiling', profilingController.create.bind(profilingController));
profilingRouter.put('/profiling/:id', profilingController.update.bind(profilingController));
profilingRouter.delete('/profiling/:id', profilingController.delete.bind(profilingController));
profilingRouter.post('/profiling/upload', upload.single('file'), profilingController.uploadFile.bind(profilingController));
profilingRouter.post('/profiling-table', profilingController.getProfilingTable.bind(profilingController));
profilingRouter.get('/profilng-change-status/:id', profilingController.changeStatus.bind(profilingController));

export default profilingRouter;
