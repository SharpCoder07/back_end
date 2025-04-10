import { FeedbackRepository } from "../repositories/feedback.repository";
import { SystemLogsService } from "./system.logs.services";
import { ACTION } from "../utils/enum.data";
import { log } from "../config/logger.config";
import Feedback from "../models/feedback";

export class FeedbackService {
    protected module = 'feedback'
    protected feedbackRepository: FeedbackRepository
    protected systemLogsService: SystemLogsService
    constructor() {
        this.feedbackRepository = new FeedbackRepository();
        this.systemLogsService = new SystemLogsService();
    }

    public async getAll(search:string, limit:number, offset:number, sortBy:string, sortOrder:string, page:number, filters:any): Promise<Feedback[] | any> {
        try {
            return  await this.feedbackRepository.getAll(search, limit, offset, sortBy, sortOrder, page, filters);
        } catch (error: any) {
            log.error('Error in FeedbackService getAll method', error);
            throw new Error(error);
        }
    }

    public async get(id: number) {
        try {
            return await this.feedbackRepository.get(id);
        } catch (error: any) {
            log.error('Error in FeedbackService get method', error);
            throw new Error(error);
        }
    }

    public async create(data: any) {
        try {
            const result = await this.feedbackRepository.create(data);
            if (!result) {
                throw new Error("Feedback not created");
            } else {
                const logData = {
                    actioned_by: data?.user?.id || 0,
                    type: this.module,
                    type_id: result.id,
                    action: ACTION.CREATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Feedback created successfully'
                }
                this.systemLogsService.create(logData);
            }
            return result;
        } catch (error: any) {
            log.error('Error in FeedbackService create method', error);
            throw new Error(error);
        }
    }

    public async update(id: number, data: any) {
        try {
            const result = await this.feedbackRepository.update(id, data);
            if (!result) {
                throw new Error("Feedback not updated");
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.UPDATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Feedback updated successfully'
                }
                this.systemLogsService.create(logData);
            }
            return result;
        } catch (error: any) {
            log.error('Error in FeedbackService update method', error);
            throw new Error(error);
        }
    }

    public async delete(id: number) {
        try {
           const result = await this.feedbackRepository.delete(id);
           if (!result) {
                throw new Error("Feedback not deleted");
            } else {
                const logData = {
                    actioned_by: id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.DELETE,
                    data: result || {},
                    ip_address: id,
                    user_agent: id,
                    message: 'Feedback deleted successfully'
                }
                this.systemLogsService.create(logData);
            }
            return result;
        } catch (error: any) {
            log.error('Error in FeedbackService delete method', error);
            throw new Error(error);
        }
    }
}