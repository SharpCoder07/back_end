import { TaskController } from '../controllers/task.controller';
import { Router } from 'express';
import { CheckJwt } from '../middlewares/checkjwt';

const taskRoutes = Router();
const taskController = new TaskController();

taskRoutes.get('/task', CheckJwt.check, taskController.index.bind(taskController));
taskRoutes.get('/task/:id', CheckJwt.check, taskController.show.bind(taskController));
taskRoutes.post('/task', CheckJwt.check, taskController.create.bind(taskController));
taskRoutes.put('/task/:id', CheckJwt.check, taskController.update.bind(taskController));
taskRoutes.delete('/task/:id', CheckJwt.check, taskController.destroy.bind(taskController));
taskRoutes.post('/task-table', CheckJwt.check, taskController.taskTable.bind(taskController));
taskRoutes.post('/change-status/:id', CheckJwt.check, taskController.changeStatus.bind(taskController));
taskRoutes.post('/change-priority/:id', CheckJwt.check, taskController.changePriority.bind(taskController));

export default taskRoutes;