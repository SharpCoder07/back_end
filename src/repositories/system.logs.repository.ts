import SystemLogs from "../models/system.logs";
import { BaseRepository } from "./base/base.repository";
import { log } from "../config/logger.config";
import { Includeable, Op } from "sequelize";
import User from "../models/user";
import { LIMIT, OFFSET, SORT_BY, SORT_ORDER, SystemLogsAllowedFields } from "../utils/enum.data";
import { applyFilters } from "../utils/filters.helper";

export class SystemLogsRepository extends BaseRepository<SystemLogs> {
    public async create(data: any): Promise<SystemLogs | any> {
        try {
            const result = await SystemLogs.create(data);
            return result;
        } catch (error: Error | any) {
            log.error("Error in creating system logs", error);
            throw new Error(error.message);
        }
    }

    public async update(id: number, data: any): Promise<SystemLogs | any> {
        try {
            const result = await SystemLogs.update(data, { where: { id: id } });
            return result;
        } catch (error: Error | any) {
            log.error("Error in updating system logs", error);
            throw new Error(error.message);
        }
    }
    public async destroy(id: number): Promise<SystemLogs | any> {
        try {
            const result = await SystemLogs.destroy({ where: { id: id } });
            return result;
        } catch (error: Error | any) {
            log.error("Error in deleting system logs", error);
            throw new Error(error.message);
        }
    }

    public async show(id: number): Promise<SystemLogs | any> {
        try {
            const result = await SystemLogs.findByPk(id, { include: [{ model: User, as: 'user', attributes: ['id', 'name'] }] });
            return result;
        } catch (error: Error | any) {
            log.error("Error in fetching system logs", error);
            throw new Error(error.message);
        }
    }

    public async findAll(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any): Promise<any> {
        try {
            const whereClause = search
                ? {
                    [Op.or]: [
                        { data: { [Op.like]: `%${search}%` } },
                        { type: { [Op.like]: `%${search}%` } },
                        { '$user.name$': { [Op.like]: `%${search}%` } },
                    ],
                }
                : {};

            if (filters) {
                applyFilters(filters, whereClause, SystemLogsAllowedFields);
            }
            const totalRecords = await SystemLogs.count();
            const includeClause = [
                { model: User, as: 'user', attributes: ['id', 'name'] }
            ]

            const filteredRecords = await SystemLogs.count({
                where: whereClause,
                include: includeClause,

            });
             const totalPages = Math.ceil(filteredRecords / limit);
            const currentPage = offset / limit + 1;
            const systemLogs = await SystemLogs.findAll({
                where: whereClause,
                order:[[sortBy || SORT_BY, sortOrder || SORT_ORDER]],
                limit: limit || LIMIT,
                offset: offset || OFFSET,
                include: includeClause,
                attributes: {
                    exclude: ['data']
                },

            });

            return {
                totalRecords,
                filteredRecords,
                totalPages,
                currentPage,
                systemLogs,
            };
        } catch (error: Error | any) {
            log.error("Error in fetching system logs", error.message);
            throw new Error("Error in fetching system logs");
        }
    }

    public async findByTypeAndTypeId(type: string, id: number): Promise<SystemLogs[] | any> {
        try {
            let include: Includeable[] = [{ model: User, as: 'user', attributes: ['id', 'name'] }]

            if (type === 'customer') {
                include.push({
                    model: SystemLogs,
                    as: 'children',
                    attributes: ['id', 'parent_id', 'parent_type', 'type', 'type_id', 'action', 'createdAt']
                })
            }
            const result = await SystemLogs.findAll({
                where: { type, type_id: id },
                include:include,
                order: [['createdAt', 'DESC']],
                attributes: ['id', 'type', 'type_id', 'action', 'createdAt'],
                logging: true,

            });
            return result;
        } catch (error: Error | any) {
            log.error("Error in fetching system logs", error);
            throw new Error(error.message);
        }
    }

}