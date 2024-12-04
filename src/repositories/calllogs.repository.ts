import CallLogs from "../models/call.logs";
import { BaseRepository } from "./base/base.repository";
import { log } from "../config/logger.config";
import { Op } from "sequelize";
import User from "../models/user";

export class CallLogsRepository extends BaseRepository<CallLogs> {

    public async callLogsTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string): Promise<any> {
        try {
            const order: [string, string][] = sortBy ? [[sortBy, sortOrder || 'ASC']] : [['id', 'ASC']];

            const whereClause = search
                ? {
                    [Op.or]: [
                        { type: { [Op.like]: `%${search}%` } },
                        { response: { [Op.like]: `%${search}%` } },
                        { remarks: { [Op.like]: `%${search}%` } },
                        { feedback_type: { [Op.like]: `%${search}%` } },
                        { status: { [Op.like]: `%${search}%` } },
                        { '$calledBy.name$': { [Op.like]: `%${search}%` } },
                    ],
                }
                : {};

            const totalRecords = await CallLogs.count();

            const filteredRecords = await CallLogs.count({
                where: whereClause,
                include: [
                    { model: User, as: 'calledBy', attributes: ['id', 'name'] }
                ]
            });

            const callLogs = await CallLogs.findAll({
                where: whereClause,
                order,
                limit,
                offset,
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] },
                include: [
                    { model: User, as: 'calledBy', attributes: ['id', 'name'] }
                ]
            });

            return {
                totalRecords,
                filteredRecords,
                callLogs,
            };
        } catch (error: Error | any) {
            log.error("Error in fetching call logs", error.message);
            throw new Error("Error in fetching call logs");
        }
    }

    public async create(data: any): Promise<CallLogs | any> {
        try {
            const result = await CallLogs.create(data);
            if (!result) {
                return false;
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in creating call logs", error.message);
            throw new Error(error.message);
        }
    }

    public async update(id: number, data: any): Promise<CallLogs | any> {
        try {
            const result = await CallLogs.findByPk(id);
            if (!result) {
                return false;
            }
            return await CallLogs.update(data, { where: { id: id } });
        } catch (error: Error | any) {
            log.error("Error in updating call logs", error.message);
            throw new Error(error.message);
        }
    }
    public async show(id: number): Promise<CallLogs | any> {
        try {
            const result = await CallLogs.findByPk(id, {
                include: [
                    {
                        model: User,
                        as: 'calledBy',
                        attributes: ['id', 'name']
                    }
                ]
            })
            if (!result) {
                return false;
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in fetching call logs", error.message);
            throw new Error(error.message);
        }
    }
    public async destroy(id: number): Promise<CallLogs | any> {
        try {
            const result = await CallLogs.destroy({ where: { id: id } });
            if (!result) {
                return false;
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in deleting call logs", error.message);
            throw new Error(error.message);
        }
    }
    public async findByTypeAndTypeId(type: string, id: number): Promise<CallLogs | any> {
        try {
            const result = await CallLogs.findAll({ where: { type: type, type_id: id },
                include: [
                    {
                        model: User,
                        as: 'calledBy',
                        attributes: ['id', 'name']
                    }
                ]
            });
            if (!result) {
                return false;
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in fetching call logs", error.message);
            throw new Error(error.message);
        }
    }
}