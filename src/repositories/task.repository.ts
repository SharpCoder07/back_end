import { Task } from "../models/task";
import { BaseRepository } from "./base/base.repository";
import { Op } from "sequelize";
import { applyFilters } from "../utils/filters.helper";
import { log } from "../config/logger.config";
import Customer from "../models/customer";
import TaskUser from "../models/task.user";
import User from "../models/user";
import { fn, col } from 'sequelize';


const STATUSES = [
    'not_started',
    'in_progress',
    'completed',
    'on_hold',
    'canceled',
    'awaiting_feedback',
    'testing',
    'total'
];
export class TaskRepository extends BaseRepository<Task> {

    public async show(id: number): Promise<Task | any> {
        try {
            const result = await Task.findByPk(id,
                {
                    include: [
                        { model: Customer, as: 'customer', attributes: ['id', 'company'] },
                        { model: User, as: 'createdBy', attributes: ['id', 'name'] },
                        {
                            model: User,
                            as: 'users',
                            attributes: ['id', 'name'],
                            through: { attributes: [] }
                        }
                    ]
                });
            if (!result) {
                return null;
            }
            return result;
        } catch (error: any) {
            log.error('Fetch Task By Id Error:', error);
            throw new Error(error.message);
        }
    }
    public async create(data: any): Promise<Task | any> {
        try {
            const taskData: any = {
                subject: data.subject,
                start_date: new Date(data.start_date),
                due_date: data.due_date ? new Date(data.due_date) : null,
                type: data.type,
                customer_id: data.customer_id,
                is_public: data.is_public,
                is_billable: data.is_billable,
                tags: data.tags,
                attachment: data.attachment,
                description: data.description,
                priority: data.priority,
                status: data.status,
                created_by: data.created_by,
            };

            const result = await Task.create(taskData);

            if (data.assignees?.length) {
                await this.assignTaskToUser(result.id, data.assignees);
            }

            return result;
        } catch (error: any) {
            log.error('Task creation error:', error);
            throw new Error(error.message);
        }
    }

    public async update(id: number, data: any): Promise<Task | any> {
        try {
            const [rowsUpdated] = await Task.update(data, { where: { id } });

            if (!rowsUpdated) return null;

            const updatedTask = await Task.findByPk(id);

            if (!updatedTask) return null;

            if (data.assignees?.length) {
                await this.assignTaskToUser(updatedTask.id, data.assignees, "update");
            }

            return updatedTask;
        } catch (error: any) {
            log.error('Task update error:', error);
            throw new Error('Failed to update task');
        }
    }

    public async assignTaskToUser(taskId: number | string, userIds: number[], type = ""): Promise<void | any> {
        try {
            const assigneeData = userIds.map((userId) => ({
                task_id: taskId,
                user_id: userId,
            }));
            if (type === "update") {
                // Delete existing assignments first
                await TaskUser.destroy({ where: { task_id: taskId } });

                // Then insert the new assignees
                await TaskUser.bulkCreate(assigneeData);
                return true;
            } else {
                // On create, just bulk insert new assignees
                await TaskUser.bulkCreate(assigneeData, { ignoreDuplicates: true });
                return true;
            }
        } catch (error: any) {
            log.error('Error assigning task to users:', error);
            throw new Error('Failed to assign users to task');
        }
    }

    public async destroy(id: number | string): Promise<number | any> {
        try {
            const result = await Task.destroy({ where: { id: id } });
            if (!result) {
                return null;
            } else {
                return result
            }
        } catch (error: any) {
            log.error('Delete Task Error:', error);
            throw new Error(error.message);
        }
    }
    public async taskTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any): Promise<{ totalRecords: number; filteredRecords: number; task: any[]; }> {

        try {
            const order: [string, string][] = sortBy ? [[sortBy, sortOrder || 'ASC']] : [['id', 'ASC']];
            const whereClause = search
                ? {
                    [Op.or]: [
                        { subject: { [Op.like]: `%${search}%` } },
                        { type: { [Op.like]: `%${search}%` } },
                        { start_date: { [Op.like]: `%${search}%` } },
                        { due_date: { [Op.like]: `%${search}%` } },
                        { priority: { [Op.like]: `%${search}%` } },
                        { status: { [Op.like]: `%${search}%` } },
                        { description: { [Op.like]: `%${search}%` } },
                        { '$customer.company$': { [Op.like]: `%${search}%` } },
                    ],
                }
                : {};
            if (filters) {
                const allowedFilters = ['type', 'subject', 'start_date', 'due_date', 'priority', 'related_to', 'description', 'status'];
                applyFilters(filters, whereClause, allowedFilters);
            }
            const totalRecords = await Task.count();

            const filteredRecords = await Task.count({
                where: whereClause,
                include: [
                    { model: Customer, as: 'customer', attributes: ['id', 'company'] },
                    { model: User, as: 'createdBy', attributes: ['id', 'name'] },
                    {
                        model: User,
                        as: 'users',
                        attributes: ['id', 'name'],
                        through: { attributes: [] }
                    }
                ]
            });

            const task = await Task.findAll({
                where: whereClause,
                order,
                // limit,
                offset,
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] },
                include: [
                    { model: Customer, as: 'customer', attributes: ['id', 'company'] },
                    { model: User, as: 'createdBy', attributes: ['id', 'name'] },
                    {
                        model: User,
                        as: 'users',
                        attributes: ['id', 'name'],
                        through: { attributes: [] }
                    }
                ]
            });

            return {
                totalRecords,
                filteredRecords,
                task,
            } as any;
        } catch (error: Error | any) {
            log.error('Fetch Task Table Error:', error);
            throw new Error(error.message);
        }
    }
    public async changeStatus(id: number | string, status: string): Promise<number | any> {
        try {
            const task = await Task.findByPk(id);
            if (!task) {
                return false;
            }
           return await task.update({ status: status });
        } catch (error: any) {
            log.error('Change Status Task Error:', error);
            throw new Error(error.message);
        }
    }
    public async changePriority(id: number | string, priority: string): Promise<number | any> {
        try {
            const task = await Task.findByPk(id);
            if (!task) {
                return false;
            }
            return await task.update({ priority: priority });
            
        } catch (error: any) {
            log.error('Change Priority Task Error:', error);
            throw new Error(error.message);
        }
    }

    public async taskStatusCounter(): Promise<number | any> {
        try {
            const result = await Task.findAll({
                attributes: [
                    'status',
                    [fn('COUNT', col('status')), 'count'],
                ],
                group: ['status'],
                raw: true,
            });
    
            const totalCount = await Task.count();
    
            const statusCounts = STATUSES.map(status => {
                if (status === 'total') {
                    return { status, count: totalCount };
                }
                return {
                    status,
                    count: (result.find(res => res.status === status) as any)?.count || 0,
                };
            });
    
            return statusCounts;
        } catch (error: any) {
            log.error('Task Counter Error:', error);
            throw new Error(error.message);
        }
    }
}