import { FeedbacksController } from "../controllers/feedbacks.controller";
import { CheckJwt } from "../middlewares/check.jwt";
import { Router } from "express";
const feedbackRoutes = Router();
const feedbacksController = new FeedbacksController();

feedbackRoutes.get('/:id', CheckJwt.check, feedbacksController.get);
feedbackRoutes.get('/', CheckJwt.check, feedbacksController.getAll);
feedbackRoutes.post('/', feedbacksController.create);
feedbackRoutes.put('/:id', CheckJwt.check, feedbacksController.update);
feedbackRoutes.delete('/:id', CheckJwt.check, feedbacksController.delete);

export default feedbackRoutes;