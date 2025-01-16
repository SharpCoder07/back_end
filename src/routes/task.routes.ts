import { TasksController } from '../controllers/tasks.controller';
import { Router } from 'express';
import { CheckJwt } from '../middlewares/check.jwt';

const taskRoutes = Router();
const tasksController = new TasksController();

taskRoutes.get('/task', tasksController.index.bind(tasksController));
taskRoutes.get('/task/:id', tasksController.show.bind(tasksController));
taskRoutes.post('/task', tasksController.create.bind(tasksController));
taskRoutes.put('/task/:id', tasksController.update.bind(tasksController));
taskRoutes.delete('/task/:id', tasksController.destroy.bind(tasksController));
taskRoutes.post('/change-status/:id', tasksController.changeStatus.bind(tasksController));
taskRoutes.post('/change-priority/:id', tasksController.changePriority.bind(tasksController));
taskRoutes.post('/assign/:id', tasksController.assignTaskToUser.bind(tasksController));
taskRoutes.get('/task-count', tasksController.taskStatusCounter.bind(tasksController));

export default taskRoutes;