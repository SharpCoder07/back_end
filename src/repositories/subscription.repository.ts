import Subscription from "../models/subscription";
import { Op } from "sequelize";
import { BaseRepository } from "./base.repository";
import { log } from "../config/logger.config";
import Plan from "../models/plan";
import { SubscriptionTicket } from "../models/subscription.ticket";
import { Sequelize } from "sequelize-typescript";

export class SubscriptionRepository extends BaseRepository<Subscription> {

    public async index(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) {
        try {
            const order: [string, string][] = sortBy ? [[sortBy, sortOrder || 'ASC']] : [['id', 'ASC']];

            const whereClause = search
                ? {
                    [Op.or]: [
                        { status: { [Op.like]: `%${search}%` } },
                        { start_date: { [Op.like]: `%${search}%` } },
                        { end_date: { [Op.like]: `%${search}%` } },
                        { '$plan.name$': { [Op.like]: `%${search}%` } },
                    ],
                }
                : {};

            const totalRecords = await Subscription.count();

            const filteredRecords = await Subscription.count({
                where: whereClause,
                include: [
                    { model: Plan, as: 'plan', attributes: ['id', 'name'] }
                ]
            });

            const subscription = await Subscription.findAll({
                where: whereClause,
                order,
                limit,
                offset,
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] },
                include: [
                    { model: Plan, as: 'plan', attributes: ['id', 'name'] }
                ]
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
            const result = await Subscription.create(data);
            if (!result) return false;
            return this.show(result.id)
        } catch (error) {
            log.error("Error in creating subscription", error);
            return error
        }
    }
    public async update(id: number, data: any): Promise<Subscription | any> {
        try {
            const result = await Subscription.findByPk(id);
            if (!result) return false;
            return await Subscription.update(data, { where: { id } });
        } catch (error) {
            log.error("Error in updating subscription", error);
            return error
        }
    }
    public async delete(id: number): Promise<Subscription | any> {
        try {
            const result = await Subscription.findByPk(id);
            if (!result) return false;
            return await Subscription.destroy({ where: { id } });
        } catch (error) {
            log.error("Error in deleting subscription", error);
            return error
        }
    }
    public async show(id: number): Promise<Subscription | any> {
        try {
            const result = await Subscription.findByPk(id, { include: [{ model: Plan, as: 'plan', attributes: ['id', 'name'] }] });
            if (!result) return false;
            return result
        } catch (error) {
            log.error("Error in fetching subscription", error);
            return error
        }
    }
    public async subscriptionByCustomer(id: number): Promise<Subscription | any> {
        try {
            const result = await Subscription.findAll({
                where: { customer_id: id },
                include: [
                    { model: Plan, as: 'plan', attributes: ['id', 'name', 'no_of_tickets'] },
                    {
                        model: SubscriptionTicket,
                        as: 'subscriptionTickets',
                        attributes: [] // No need to select any specific columns for tickets
                    }
                ],
                attributes: [
                    'id',
                    'status',
                    'start_date',
                    'end_date',
                    'customer_id',
                    [Sequelize.fn('COUNT', Sequelize.col('subscriptionTickets.id')), 'usedTicketsCount']
                ],
                group: ['Subscription.id', 'subscriptionTickets.subscription_id', 'plan.id'],
                order: [['createdAt', 'DESC']]
            });

            if (!result) return false;
            return result;
        } catch (error: Error | any) {
            log.error("Error in fetching subscription", error);
            throw new Error(error?.message);
        }
    }
}