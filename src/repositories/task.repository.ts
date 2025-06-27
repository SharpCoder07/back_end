import { Task } from "../models/task";
import { BaseRepository } from "./base/base.repository";
import { Op } from "sequelize";
import { applyFilters } from "../utils/filters.helper";
import { log } from "../config/logger.config";
import TaskUser from "../models/task.user";
import User from "../models/user";
import { fn, col } from 'sequelize';
import Company from "../models/company";
import { LIMIT, OFFSET, SORT_BY, SORT_ORDER, TaskAllowedFields } from "../utils/enum.data";
import Sequelize from "sequelize";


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
                        { model: Company, as: 'company', attributes: ['id', 'name'] },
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
                company_id: data.company_id,
                is_public: data.is_public,
                is_billable: data.is_billable,
                tags: data.tags,
                description: data.description,
                priority: data.priority,
                status: data.status,
                created_by: data.created_by,
            };

            const result = await Task.create(taskData);

            if (data.assignees?.length) {
                await this.assignTaskToUser(result.id, data.assignees);
            }

            return this.show(result.id);
        } catch (error: any) {
            log.error('Task creation error:', error);
            throw new Error(error.message);
        }
    }

    public async update(id: number, data: any): Promise<Task | any> {
        try {

            const taskToUpdate = await Task.findByPk(id);

            if (!taskToUpdate) return false;

            const updatedTask = await Task.update(data, { where: { id: id } });

            if (!updatedTask) return false;

            if (data.assignees?.length) {
                await this.assignTaskToUser(id, data.assignees, "update");
            }

            return this.show(id);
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
                const taskToBeAssigned = await TaskUser.findOne({ where: { task_id: taskId } });
                if (!taskToBeAssigned) {
                    throw new Error('User Task not found');
                }
                await taskToBeAssigned.destroy({ force: true });
                console.warn('Deleted existing assignees');
                return await TaskUser.bulkCreate(assigneeData);
            } else {
                console.warn('Bulk inserting new assignees');
                return await TaskUser.bulkCreate(assigneeData);

            }
        } catch (error: any) {
            log.error('Error in task repository assigning task to users:', error);
            throw new Error(error.message);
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
            log.error('task repository Delete Task Error:', error);
            throw new Error(error.message);
        }
    }
    public async findAll(attributes: any): Promise<{ totalRecords: number; filteredRecords: number; task: any[]; }> {
        try {
            const { groupBy = '', search, filters = {}, limit, offset, sortBy = SORT_BY, sortOrder = SORT_ORDER } = attributes;
            const pageLimit = parseInt(limit) || LIMIT;
            const pageOffset = parseInt(offset) || OFFSET;
            const whereClause = search
                ? {
                    [Op.or]: [
                        { subject: { [Op.like]: `%${search}%` } },
                        { type: { [Op.like]: `%${search}%` } },
                        Sequelize.literal(`DATE_FORMAT(start_date, '%Y-%m-%d-%H:%i') LIKE '%${search}%'`),
                        Sequelize.literal(`DATE_FORMAT(due_date, '%Y-%m-%d-%H:%i') LIKE '%${search}%'`),
                        { due_date: { [Op.like]: `%${search}%` } },
                        { priority: { [Op.like]: `%${search}%` } },
                        { status: { [Op.like]: `%${search}%` } },
                        { description: { [Op.like]: `%${search}%` } },
                        { '$createdBy.name$': { [Op.like]: `%${search}%` } },
                    ],
                }
                : {};
            if (filters) {
                applyFilters(filters, whereClause, TaskAllowedFields);
            }
            const includeClause = [
                {
                    model: Company,
                    as: 'company',
                    attributes: ['id', 'name']
                },
                {
                    model: User,
                    as: 'createdBy',
                    attributes: ['id', 'name'],
                    required: search ? true : false
                },
                {
                    model: User,
                    as: 'users',
                    attributes: ['id', 'name'],
                    through: { attributes: [] },
                    required: search ? true : false
                }
            ]
            const totalRecords = await Task.count();

            const filteredRecords = await Task.count({
                where: whereClause,
                include: includeClause
            });
            const totalPages = Math.ceil(filteredRecords / pageLimit);
            const currentPage = pageOffset / pageLimit + 1;
            const task = await Task.findAll({
                where: whereClause,
                order: [[sortBy , sortOrder]],
                limit: pageLimit,
                offset: pageOffset,
                include: includeClause
            });

            return {
                totalPages,
                currentPage,
                totalRecords,
                perPage: pageLimit,
                hasNextPage: currentPage < totalPages,
                hasPrevPage: currentPage > 1,
                filteredRecords,
                task : groupBy === 'status' ? await this.groupByStatus(task) : task,
                counts: await this.taskStatusCounter()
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

    private async groupByStatus(tasks: Task[]) {
            const groupedTasks = tasks.reduce((acc: any, task) => {
                const status = task.status;
                if (!acc[status]) {
                    acc[status] = [];
                }
                acc[status].push(task);
                return acc;
            }, {});
            return groupedTasks;
        }
}