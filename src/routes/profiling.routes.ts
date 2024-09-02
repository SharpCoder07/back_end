import { Router } from "express";
import { ProfilingController } from '../controllers/profiling.controller';
import { ProfilingService } from "../services/profiling.service";
import { ProfilingRepository } from "../repositories/profiling.repository";

const profilingRouter = Router();

const profilingRepository = new ProfilingRepository();
const profilingService = new ProfilingService(profilingRepository);
const profilingController = new ProfilingController(profilingService);

profilingRouter.get('/profiling', profilingController.index.bind(profilingController));
profilingRouter.get('/profiling/:id', profilingController.show.bind(profilingController));
profilingRouter.post('/profiling', profilingController.create.bind(profilingController));
profilingRouter.put('/profiling/:id', profilingController.update.bind(profilingController));
profilingRouter.delete('/profiling/:id', profilingController.delete.bind(profilingController));

export default profilingRouter;
