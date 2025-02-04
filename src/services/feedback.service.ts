import { FeedbackRepository } from "../repositories/feedback.repository";
import { SystemLogsService } from "./system.logs.services";
import { ACTION } from "../utils/enum.data";
import { log } from "../config/logger.config";

export class FeedbackService {
    protected module = 'feedbacks'
    protected feedbackRepository: FeedbackRepository
    protected systemLogsService: SystemLogsService
    constructor() {
        this.feedbackRepository = new FeedbackRepository();
        this.systemLogsService = new SystemLogsService();
    }

    public getAll() {
        try {
            return this.feedbackRepository.getAll();
        } catch (error: any) {
            log.error('Error in FeedbackService getAll method', error);
            throw new Error(error);
        }
    }

    public get(id: number) {
        try {
            return this.feedbackRepository.get(id);
        } catch (error: any) {
            log.error('Error in FeedbackService get method', error);
            throw new Error(error);
        }
    }

    public create(data: any) {
        try {
            return this.feedbackRepository.create(data);
        } catch (error: any) {
            log.error('Error in FeedbackService create method', error);
            throw new Error(error);
        }
    }

    public update(id: number, data: any) {
        try {
            return this.feedbackRepository.update(id, data);
        } catch (error: any) {
            log.error('Error in FeedbackService update method', error);
            throw new Error(error);
        }
    }

    public delete(id: number) {
        try {
            return this.feedbackRepository.delete(id);
        } catch (error: any) {
            log.error('Error in FeedbackService delete method', error);
            throw new Error(error);
        }
    }
}