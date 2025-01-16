import { log } from "../config/logger.config";
import { BaseRepository } from "./base/base.repository";
import { Ticket } from "../models/ticket";
import Customer from "../models/customer";
import Plan from "../models/plan";
import Employee from "../models/employee";
import CheckList from "../models/checklist";
import User from "../models/user";

export class TicketRepository extends BaseRepository<Ticket> {
    public async findAll(limit: number): Promise<Ticket[] | any> {
        try {
            const result = await Ticket.findAll({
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
                        as : 'assignedTo',
                        attributes: ['id', 'name'],
                    },
                    {
                        model: User,
                        as : 'assignedBy',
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

    public async show(id: number): Promise<Ticket | any> {
        try {
            const result = await Ticket.findByPk(id, {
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
                        as : 'assignedTo',
                        attributes: ['id', 'name'],
                    },
                    {
                        model: User,
                        as : 'assignedBy',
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

    public async create(data: any): Promise<Ticket | any> {
        try {
            const assignedBy = data.user?.id;
            data.assigned_by = assignedBy;
            const result = await Ticket.create(data);
            if (!result) {
                return false;
            }
            return this.show(result.id);
        } catch (error: Error | any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async update(id: number, data: any): Promise<Ticket | any> {
        try {
            const assignedBy = data.user?.id;
            data.assigned_by = assignedBy;
            const result = await Ticket.update(data, { where: { id: id } });
            if (!result) {
                return false;
            }
            return this.show(id);
        } catch (error: Error | any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async delete(id: number): Promise<Ticket | any> {
        try {
            const result = await Ticket.destroy({ where: { id: id } });
            if (!result) {
                return false;
            }
            return result;
        } catch (error: Error | any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async changeStatusOrPriority(id: number, data: { [key: string]: string }, field: string): Promise<Ticket | any> {
        try {
            const updateData = { [field]: data[field] };

            const result = await Ticket.update(updateData, { where: { id } });
            if (!result) {
                return false;
            }
            return result;
        } catch (error: Error | any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }
}