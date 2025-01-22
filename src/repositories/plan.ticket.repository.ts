import { log } from "../config/logger.config";
import { BaseRepository } from "./base/base.repository";
import { PlanTicket } from "../models/plan.ticket";
import Customer from "../models/customer";
import Plan from "../models/plan";
import Employee from "../models/employee";
import CheckList from "../models/checklist";
import User from "../models/user";

export class PlanTicketRepository extends BaseRepository<PlanTicket> {
    public async findAll(limit: number): Promise<PlanTicket[] | any> {
        try {
            const result = await PlanTicket.findAll({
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

    public async show(id: number): Promise<PlanTicket | any> {
        try {
            const result = await PlanTicket.findByPk(id, {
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

    public async create(data: any): Promise<PlanTicket | any> {
        try {
            const assignedBy = data.user?.id;
            data.assigned_by = assignedBy;
            const result = await PlanTicket.create(data);
            if (!result) {
                return false;
            }
            return this.show(result.id);
        } catch (error: Error | any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async update(id: number, data: any): Promise<PlanTicket | any> {
        try {
            const assignedBy = data.user?.id;
            data.assigned_by = assignedBy;
            const result = await PlanTicket.update(data, { where: { id: id } });
            if (!result) {
                return false;
            }
            return this.show(id);
        } catch (error: Error | any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async delete(id: number): Promise<PlanTicket | any> {
        try {
            const result = await PlanTicket.destroy({ where: { id: id } });
            if (!result) {
                return false;
            }
            return result;
        } catch (error: Error | any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async changeStatusOrPriority(id: number, data: { [key: string]: string }, field: string): Promise<PlanTicket | any> {
        try {
            const updateData = { [field]: data[field] };

            const result = await PlanTicket.update(updateData, { where: { id } });
            if (!result) {
                return false;
            }
            return this.show(id);
        } catch (error: Error | any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async findByTicketNumber(ticket_no: string): Promise<PlanTicket | any> {
        try {
            const support = await PlanTicket.findOne({ where: { ticket_no: ticket_no } });
            if (!support) {
                return false;
            }
            return support;
        } catch (error: any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async assign(id: number, data: any): Promise<PlanTicket | any> {
        try {
            const updateData = { assigned_to: data.assigned_to };
            const result = await PlanTicket.findByPk(id);
            if (!result) {
                return false;
            }
            await PlanTicket.update(updateData, { where: { id } });
            return this.show(result!.id);
        } catch (error: Error | any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }
}