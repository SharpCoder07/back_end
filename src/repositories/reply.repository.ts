import Reply from "../models/reply";
import { BaseRepository } from "./base/base.repository";
import { log } from "../config/logger.config";
import User from "../models/user";

export class ReplyRepository extends BaseRepository<Reply> {
    public async findAll(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, type:string): Promise<Reply[] | any> {
        try {
            const whereClause:any = {};
            if ( type ) {
                whereClause.ticket_type = type;
            }
            const result = await Reply.findAll({
                include: [{ model: User, as: 'replier', attributes: ['id', 'name'] }],
                where: whereClause,
                limit,
                offset,
                order: [[sortBy, sortOrder]]
            });
            return result;
        } catch (error: Error | any) {
            log.error("Error in fetching replies", error);
            throw new Error(error.message);
        }
    }

    public async show(id: number): Promise<Reply | any> {
        try {
            const result = await Reply.findByPk(id, {
                include: [{ model: User, as: 'replier', attributes: ['id', 'name'] }]
            });
            if (!result) {
                return false;
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in fetching reply", error);
            throw new Error(error.message);
        }
    }
    public async create(data: any): Promise<Reply | any> {
        try {
            const result = await Reply.create(data);
            if (!result) {
                return false;
            }
            return this.show(result.id);
        } catch (error: Error | any) {
            log.error("Error in creating reply", error);
            throw new Error(error.message);
        }
    }
    public async update(id: number, data: any): Promise<Reply | any> {
        try {
            const result = await Reply.findByPk(id);
            if (!result) {
                return false;
            }
            return await Reply.update(data, { where: { id } });
        } catch (error: Error | any) {
            log.error("Error in updating reply", error);
            throw new Error(error.message);
        }
    }
    public async delete(id: number): Promise<Reply | any> {
        try {
            const result = await Reply.destroy({ where: { id } });
            if (!result) {
                return false;
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in deleting reply", error);
            throw new Error(error.message);
        }
    }

    public async getByTicketId(id: number, type:string): Promise<Reply[] | any> {
        try {
            const whereClause:any = {};
            if ( type ) {
                whereClause.ticket_type = type;
                whereClause.ticket_id = id;
            }
            const result = await Reply.findAll({
                where: { ticket_id: id },
                order: [['createdAt', 'ASC']],
                include: [{ model: User, as: 'replier', attributes: ['id', 'name'] }]
            });
            if (!result) {
                return false;
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in fetching reply", error);
            throw new Error(error.message);
        }
    }
}