import { Router } from "express";
import { NotificationsController } from "../controllers/notifications.controller";

const notificationRoutes = Router();
const notificationsController = new NotificationsController();

notificationRoutes.get('/', notificationsController.index);
notificationRoutes.get('/:id', notificationsController.show);
notificationRoutes.get('/user/:id', notificationsController.getByUserId);
notificationRoutes.post('/', notificationsController.create);
notificationRoutes.put('/mark-as-read/:id', notificationsController.markAsRead);
notificationRoutes.delete('/:id', notificationsController.delete);

export default notificationRoutes;