import { Router } from 'express';
import { GatepassesController } from '../controllers/gatepasses.controller';
const gatepassRouter = Router();
const gatepassesController = new GatepassesController();

gatepassRouter.get('/', gatepassesController.index);
gatepassRouter.get('/:id', gatepassesController.show);
gatepassRouter.post('/', gatepassesController.create);
gatepassRouter.put('/:id', gatepassesController.update);
gatepassRouter.delete('/:id', gatepassesController.destroy);

export default gatepassRouter