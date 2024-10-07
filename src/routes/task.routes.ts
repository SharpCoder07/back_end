import { TaskController } from '../controllers/task.controller';
import { Router } from 'express';

const taskRoutes = Router();
const taskController = new TaskController();

taskRoutes.get('/task', taskController.index.bind(taskController));
taskRoutes.get('/task/:id', taskController.show.bind(taskController));
taskRoutes.post('/task', taskController.create.bind(taskController));
taskRoutes.put('/task/:id', taskController.update.bind(taskController));
taskRoutes.delete('/task/:id', taskController.destroy.bind(taskController));
taskRoutes.post('/task-table', taskController.taskTable.bind(taskController));
taskRoutes.post('/change-status/:id', taskController.changeStatus.bind(taskController));
taskRoutes.post('/change-priority/:id', taskController.changePriority.bind(taskController));

export default taskRoutes;