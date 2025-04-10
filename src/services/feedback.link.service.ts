import { FeedbackLinkRepository } from "../repositories/feedback.link.repository";
import { SystemLogsService } from "./system.logs.services";
import { ACTION } from "../utils/enum.data";
import { log } from "../config/logger.config";

export class FeedbackLinkService {
    protected module = 'feedback_link'
    protected feedbackLinkRepository = new FeedbackLinkRepository();
    protected logsService = new SystemLogsService();

    public async index(search:string, limit:number, offset:number, sortBy:string, sortOrder:string, page:number, filters:any) {
        try {
            return await this.feedbackLinkRepository.index(search, limit, offset, sortBy, sortOrder, page, filters);
        } catch (error: any) {
            log.error("Error in FeedbackLinkService index method", error);
            throw new Error(error);
        }
    }
    public async show(id: number) {
        try {
            return await this.feedbackLinkRepository.show(id);
        } catch (error: any) {
            log.error("Error in FeedbackLinkService show method", error);
            throw new Error(error);
        }
    }
    public async create(data: any) {
        try {
            const result = await this.feedbackLinkRepository.create(data);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: result.id,
                    action: ACTION.CREATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Feedback Link created successfully'
                }
                await this.logsService.create(logData);
            }
            return result;
        } catch (error: any) {
            log.error("Error in FeedbackLinkService create method", error);
            throw new Error(error);
        }
    }

    public async update(id: number, data: any) {
        try {
            const result = await this.feedbackLinkRepository.update(id, data);
            if (!result) {
                throw new Error("Feedback Link not found");
            }
            const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: id,
                action: ACTION.UPDATE,
                data: data || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: 'Feedback Link updated successfully'
            }
            await this.logsService.create(logData);
            return result;
        } catch (error: any) {
            log.error("Error in FeedbackLinkService update method", error);
            throw new Error(error);
        }
    }

    public async destroy(id: number, data: any) {
        try {
            const result = await this.feedbackLinkRepository.destroy(id);
            if (!result) {
                throw new Error("Feedback Link not found");
            }
            const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: id,
                action: ACTION.DELETE,
                data: result || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: 'Feedback Link deleted successfully'
            }
            await this.logsService.create(logData);
            return result;
        } catch (error: any) {
            log.error("Error in FeedbackLinkService destroy method", error);
            throw new Error(error);
        }
    }

    public checkValidUrl = async(data: any) => {
        try {
            return await this.feedbackLinkRepository.checkValidUrl(data);
        } catch (error: any) {
            log.error("Error in FeedbackLinkService checkValidUrl method", error);
            throw new Error(error);
        }
    }

    public checkAcitveUrl = async(data: any) => {
        try {
            return await this.feedbackLinkRepository.checkAcitveUrl(data);
        } catch (error: any) {
            log.error("Error in FeedbackLinkService checkAcitveUrl method", error);
            throw new Error(error);
        }
    }
}