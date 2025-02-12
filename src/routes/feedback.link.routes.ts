import { FeedbackLinksController } from "../controllers/feedback.links.controller";
import { Router } from "express";
import { CheckJwt } from "../middlewares/check.jwt";

const feedbackLinksRoutes = Router();
const feedbackLinksController = new FeedbackLinksController();

feedbackLinksRoutes.get('/', CheckJwt.check,  feedbackLinksController.index);
feedbackLinksRoutes.get('/:id', CheckJwt.check,  feedbackLinksController.show);
feedbackLinksRoutes.post('/', CheckJwt.check,  feedbackLinksController.create);
feedbackLinksRoutes.put('/:id', CheckJwt.check,  feedbackLinksController.update);
feedbackLinksRoutes.delete('/:id', CheckJwt.check,  feedbackLinksController.destroy);
feedbackLinksRoutes.post('/check-url',  feedbackLinksController.checkValidUrl);
feedbackLinksRoutes.post('/active-url',  feedbackLinksController.checkAcitveUrl);

export default feedbackLinksRoutes