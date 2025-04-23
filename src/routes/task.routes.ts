import { TasksController } from '../controllers/tasks.controller';
import { Router } from 'express';
import { checkPermission } from '../middlewares/check.permission';

const taskRoutes = Router();
const tasksController = new TasksController();

taskRoutes.get('/', checkPermission('task', 'read'), tasksController.index.bind(tasksController));
taskRoutes.get('/:id', checkPermission('task', 'view'), tasksController.show.bind(tasksController));
taskRoutes.post('/', checkPermission('task', 'write'), tasksController.create.bind(tasksController));
taskRoutes.put('/:id', checkPermission('task', 'edit'), tasksController.update.bind(tasksController));
taskRoutes.delete('/:id', checkPermission('task', 'delete'), tasksController.destroy.bind(tasksController));
taskRoutes.post('/change-status/:id', checkPermission('task', 'change_field'), tasksController.changeStatus.bind(tasksController));
taskRoutes.post('/change-priority/:id', checkPermission('task', 'change_field'), tasksController.changePriority.bind(tasksController));
taskRoutes.post('/assign/:id', checkPermission('task', 'assign'), tasksController.assignTaskToUser.bind(tasksController));
taskRoutes.post('/dynamic/list', checkPermission('task', 'read'), tasksController.getListByField);

export default taskRoutes;