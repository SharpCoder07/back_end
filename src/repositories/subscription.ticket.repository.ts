import { log } from "../config/logger.config";
import { BaseRepository } from "./base/base.repository";
import { SubscriptionTicket } from "../models/subscription.ticket";
import Customer from "../models/customer";
import Plan from "../models/plan";
import Employee from "../models/employee";
import CheckList from "../models/checklist";
import User from "../models/user";

export class SubscriptionTicketRepository extends BaseRepository<SubscriptionTicket> {
    public async findAll(limit: number): Promise<SubscriptionTicket[] | any> {
        try {
            const result = await SubscriptionTicket.findAll({
                order: [["createdAt", "DESC"]],
                include: [
                    {
                        model: Plan,
                        attributes: ['id', 'name'],
                    },
                    {
                        model: Customer,
                        attributes: ['id', 'company'],
                    },
                    {
                        model: CheckList,
                        attributes: ['id', 'name'],
                    },
                    {
                        model: Employee,
                        attributes: ['id', 'first_name', 'last_name'],
                    },
                    {
                        model: User,
                        as: 'assignedTo',
                        attributes: ['id', 'name'],
                    },
                    {
                        model: User,
                        as: 'assignedBy',
                        attributes: ['id', 'name'],
                    },
                ],
                limit: limit
            });
            if (!result) {
                return false;
            }
            return result;
        } catch (error: Error | any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async show(id: number): Promise<SubscriptionTicket | any> {
        try {
            const result = await SubscriptionTicket.findByPk(id, {
                include: [
                    {
                        model: Plan,
                        attributes: ['id', 'name'],
                    },
                    {
                        model: Customer,
                        attributes: ['id', 'company'],
                    },
                    {
                        model: CheckList,
                        attributes: ['id', 'name'],
                    },
                    {
                        model: Employee,
                        attributes: ['id', 'first_name', 'last_name'],
                    },
                    {
                        model: User,
                        as: 'assignedTo',
                        attributes: ['id', 'name'],
                    },
                    {
                        model: User,
                        as: 'assignedBy',
                        attributes: ['id', 'name'],
                    },
                ]
            });
            if (!result) {
                return false;
            }
            return result;
        } catch (error: Error | any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async create(data: any): Promise<SubscriptionTicket | any> {
        try {
            const assignedBy = data.user?.id;
            data.assigned_by = assignedBy;
            data.created_by = data.user?.id;
            console.log('data', data);
            const result = await SubscriptionTicket.create(data);
            if (!result) {
                return false;
            }
            return this.show(result.id);
        } catch (error: Error | any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async update(id: number, data: any): Promise<SubscriptionTicket | any> {
        try {
            const assignedBy = data.user?.id;
            data.assigned_by = assignedBy;
            const result = await SubscriptionTicket.update(data, { where: { id: id } });
            if (!result) {
                return false;
            }
            return this.show(id);
        } catch (error: Error | any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async delete(id: number): Promise<SubscriptionTicket | any> {
        try {
            const result = await SubscriptionTicket.destroy({ where: { id: id } });
            if (!result) {
                return false;
            }
            return result;
        } catch (error: Error | any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async changeStatusOrPriority(id: number, data: { [key: string]: string }, field: string): Promise<SubscriptionTicket | any> {
        try {
            const updateData = { [field]: data[field] };

            const result = await SubscriptionTicket.update(updateData, { where: { id } });
            if (!result) {
                return false;
            }
            return this.show(id);
        } catch (error: Error | any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async findByTicketNumber(ticket_no: string): Promise<SubscriptionTicket | any> {
        try {
            const support = await SubscriptionTicket.findOne({ where: { ticket_no: ticket_no } });
            if (!support) {
                return false;
            }
            return support;
        } catch (error: any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async assign(id: number, data: any): Promise<SubscriptionTicket | any> {
        try {
            const updateData = { assigned_to: data.assigned_to };
            const result = await SubscriptionTicket.findByPk(id);
            if (!result) {
                return false;
            }
            await SubscriptionTicket.update(updateData, { where: { id } });
            return this.show(result!.id);
        } catch (error: Error | any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }
}