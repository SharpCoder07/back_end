import { FeedbackLinksController } from "../controllers/feedback.links.controller";
import { Router } from "express";

const feedbackLinksRoutes = Router();
const feedbackLinksController = new FeedbackLinksController();

feedbackLinksRoutes.get('/', feedbackLinksController.index);
feedbackLinksRoutes.get('/:id', feedbackLinksController.show);
feedbackLinksRoutes.post('/', feedbackLinksController.create);
feedbackLinksRoutes.put('/:id', feedbackLinksController.update);
feedbackLinksRoutes.delete('/:id', feedbackLinksController.destroy);
feedbackLinksRoutes.post('/check-url', feedbackLinksController.checkValidUrl);

export default feedbackLinksRoutes