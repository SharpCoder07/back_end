import Subscription from "../models/subscription";
import { Op } from "sequelize";
import { BaseRepository } from "./base.repository";
import { log } from "../config/logger.config";

export class SubscriptionRepository extends BaseRepository<Subscription> {
    private readonly model = Subscription;

    public async index(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) {
        try {
            const order: [string, string][] = sortBy ? [[sortBy, sortOrder || 'ASC']] : [['id', 'ASC']];

            const whereClause = search
                ? {
                    [Op.or]: [
                        { data: { [Op.like]: `%${search}%` } },
                        { type: { [Op.like]: `%${search}%` } },
                        { '$user.name$': { [Op.like]: `%${search}%` } },
                    ],
                }
                : {};

            const totalRecords = await this.model.count();

            const filteredRecords = await this.model.count({
                where: whereClause,
                // include: [
                //     { model: User, as: 'user', attributes: ['id', 'name'] }
                // ]
            });

            const subscription = await this.model.findAll({
                where: whereClause,
                order,
                limit,
                offset,
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] },
                // include: [
                //     { model: User, as: 'user', attributes: ['id', 'name'] }
                // ]
            });

            return {
                totalRecords,
                filteredRecords,
                subscription,
            };
        } catch (error: Error | any) {
            log.error("Error in fetching system logs", error.message);
            throw new Error("Error in fetching system logs");
        }
    }
    public async create(data: any): Promise<Subscription | any> {
        try {
            const result = await this.model.create(data);
            if (!result) return false;
            return result
        } catch (error) {
            return error
        }
    }
    public async update(id: number, data: any): Promise<Subscription | any> {
        try {
            const result = await this.model.findByPk(id);
            if (!result) return false;
            return await this.model.update(data, { where: { id } });
        } catch (error) {
            return error
        }
    }
    public async delete(id: number): Promise<Subscription | any> {
        try {
            const result = await this.model.findByPk(id);
            if (!result) return false;
            return await this.model.destroy({ where: { id } });
        } catch (error) {
            return error
        }
    }
    public async show(id: number): Promise<Subscription | any> {
        try {
            const result = await this.model.findByPk(id);
            if (!result) return false;
            return result
        } catch (error) {
            return error
        }
    }
}