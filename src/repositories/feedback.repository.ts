import Feedback from "../models/feedback";
import { BaseRepository } from "./base.repository";
import { log } from "../config/logger.config";

export class FeedbackRepository extends BaseRepository<Feedback> {
    public getAll(): Promise<Feedback[] | Error | any> {
        try {
            return Feedback.findAll();
        } catch (error: any) {
            log.error('Error in FeedbackRepository getAll method', error);
            throw new Error(error);
        }
    }

    public get(id: number): Promise<Feedback | Error | any> {
        try {
            return Feedback.findByPk(id);
        } catch (error: any) {
            log.error('Error in FeedbackRepository get method', error);
            throw new Error(error);
        }
    }

    public create(data: any): Promise<Feedback | Error | any> {
        try {
            return Feedback.create(data);
        } catch (error: any) {
            log.error('Error in FeedbackRepository create method', error);
            throw new Error(error);
        }
    }

    public update(id: number, data: any): Promise<Feedback | Error | any> {
        try {
            return Feedback.update(data, { where: { id: id } });
        } catch (error: any) {
            log.error('Error in FeedbackRepository update method', error);
            throw new Error(error);
        }
    }

    public delete(id: number): Promise<Feedback | Error | any> {
        try {
            return Feedback.destroy({ where: { id: id } });
        } catch (error: any) {
            log.error('Error in FeedbackRepository delete method', error);
            throw new Error(error);
        }
    }
}