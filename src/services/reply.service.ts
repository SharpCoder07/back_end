import { ReplyRepository } from "../repositories/reply.repository";
import { SystemLogsService } from "./system.logs.services";
import { ACTION } from "../utils/enum.data";
import { log } from "../config/logger.config";

export class ReplyService {
    protected replyRepository = new ReplyRepository()
    protected systemLogsService = new SystemLogsService()
    protected module = 'replies'

    public async index(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, type:string) {
        try {
            return await this.replyRepository.findAll(search, limit, offset, sortBy, sortOrder, type);
        } catch (error: Error | any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async show(id: number) {
        try {
            return await this.replyRepository.show(id);
        } catch (error: Error | any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async create(data: any) {
        try {
            const result = await this.replyRepository.create(data);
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
                    message: 'Reply created successfully'
                }
                await this.systemLogsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in ReplyService create method", error);
            throw new Error(error.message);
        }
    }
    public async update(id: number, data: any) {
        try {
            const result = await this.replyRepository.update(id, data);
            const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: id,
                action: ACTION.UPDATE,
                data: result || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: 'Reply updated successfully'
            }
            await this.systemLogsService.create(logData);
            return result;
        } catch (error: Error | any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async delete(id: number, data: any) {
        try {
            const result = await this.replyRepository.delete(id);
            const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: id,
                action: ACTION.DELETE,
                data: result || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: 'Reply deleted successfully'
            }
            await this.systemLogsService.create(logData);
            return result;
        } catch (error: Error | any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async getByTicketId(id: number,  type:string) {
        try {
            return await this.replyRepository.getByTicketId(id, type);
        } catch (error: Error | any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }
}