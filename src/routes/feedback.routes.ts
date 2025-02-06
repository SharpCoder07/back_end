import { FeedbacksController } from "../controllers/feedbacks.controller";
import { Router } from "express";
const feedbackRoutes = Router();
const feedbacksController = new FeedbacksController();

feedbackRoutes.get('/:id', feedbacksController.get);
feedbackRoutes.get('/', feedbacksController.getAll);
feedbackRoutes.post('/', feedbacksController.create);
feedbackRoutes.put('/:id', feedbacksController.update);
feedbackRoutes.delete('/:id', feedbacksController.delete);

export default feedbackRoutes;