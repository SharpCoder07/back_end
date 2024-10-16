import { TasksController } from '../controllers/tasks.controller';
import { Router } from 'express';
import { CheckJwt } from '../middlewares/checkjwt';

const taskRoutes = Router();
const tasksController = new TasksController();

taskRoutes.get('/task', CheckJwt.check, tasksController.index.bind(tasksController));
taskRoutes.get('/task/:id', CheckJwt.check, tasksController.show.bind(tasksController));
taskRoutes.post('/task', CheckJwt.check, tasksController.create.bind(tasksController));
taskRoutes.put('/task/:id', CheckJwt.check, tasksController.update.bind(tasksController));
taskRoutes.delete('/task/:id', CheckJwt.check, tasksController.destroy.bind(tasksController));
taskRoutes.post('/change-status/:id', CheckJwt.check, tasksController.changeStatus.bind(tasksController));
taskRoutes.post('/change-priority/:id', CheckJwt.check, tasksController.changePriority.bind(tasksController));

export default taskRoutes;