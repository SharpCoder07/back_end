import { Router } from "express";
import { ProfilingController } from '../controllers/profiling.controller';
import { ProfilingService } from "../services/profiling.service";
import { ProfilingRepository } from "../repositories/profiling.repository";

const proflingRouter = Router();

const profilingRepository = new ProfilingRepository();
const profilingService = new ProfilingService(profilingRepository);
const profilingController = new ProfilingController(profilingService);

proflingRouter.get('/profiling', profilingController.index);


export default proflingRouter