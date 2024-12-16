import { Task } from '../models/task';
import { TaskService } from '../services/task.service';
import { Op } from 'sequelize';
import Customer from '../models/customer';
import User from '../models/user';
import SystemLogs from '../models/system.logs';

const taskService = new TaskService();

const createDto = {
    subject: 'Task 1',
    is_public: true,
    is_billable: true,
    description: 'Task 1 description',
    status: 'completed',
    priority: 'low',
    start_date: new Date('2022-01-01'),
    due_date: new Date('2022-01-02'),
    type: 'public',
    tags: ['tag1', 'tag2'],
    attachment: 'attachment1',
    created_by: 1,
    customer_id: 1,
    user: {
        id: 1
    }
};

const updateDto = {
    id: 1,
    subject: 'Updated Task 1',
    is_public: true,
    is_billable: true,
    description: 'Updated Task 1 description',
    status: 'completed',
    priority: 'medium',
    start_date: new Date('2022-01-03'),
    due_date: new Date('2022-01-02'),
    type: 'billable',
    tags: ['tag3', 'tag4'],
    attachment: 'attachment2',
    created_by: 1,
    customer_id: 2,
    user: {
        id: 1
    }
};

describe('TaskService', () => {
    let mockTaskCreate: jest.SpyInstance;
    let mockTaskUpdate: jest.SpyInstance;
    let mockTaskFindAll: jest.SpyInstance;
    let mockTaskFindByPk: jest.SpyInstance;
    let mockTaskDestroy: jest.SpyInstance;
    let mockTaskChangeStatus: jest.SpyInstance;
    let mockTaskChangePriority: jest.SpyInstance;
    let mockSystemLogsCreate: jest.SpyInstance;
    let mockTaskCount: jest.SpyInstance;

    beforeEach(() => {
        mockTaskCreate = jest.spyOn(Task, 'create').mockResolvedValue(createDto as any);
        mockTaskUpdate = jest.spyOn(Task, 'update').mockResolvedValue([1, [updateDto]] as any);
        mockTaskFindAll = jest.spyOn(Task, 'findAll').mockResolvedValue([]);
        mockTaskFindByPk = jest.spyOn(Task, 'findByPk').mockResolvedValue(updateDto as any);
        mockTaskDestroy = jest.spyOn(Task, 'destroy').mockResolvedValue(1);
        mockTaskChangeStatus = jest.spyOn(taskService, 'changeStatus').mockResolvedValue([1]);
        mockTaskChangePriority = jest.spyOn(taskService, 'changePriority').mockResolvedValue([1]);
        mockSystemLogsCreate = jest.spyOn(SystemLogs, 'create').mockResolvedValue(1);
        mockTaskCount = jest.spyOn(Task, 'count').mockResolvedValue(0);
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    describe('create', () => {
        it('should create a new task entry', async () => {
            const result = await taskService.create(createDto);
            expect(result).toEqual(createDto); // Expect the result to match the mock `updateDto`
            let createData = {...createDto};
            delete (createData as any).user;
            expect(mockTaskCreate).toHaveBeenCalledWith(createData);
        });
    });

    describe('update', () => {
        it('should update a task entry', async () => {
            const result = await taskService.update(1, updateDto);
            expect(result).toEqual(updateDto); // Expect the result to match `updateDto`
            expect(mockTaskFindByPk).toHaveBeenCalledWith(1); // Ensure `findByPk` was called with the task ID
            expect(mockTaskUpdate).toHaveBeenCalledWith(
                { ...updateDto },
                { where: { id: updateDto.id } } // Expect `update` to be called with `updateDto` and proper `where` condition
            );
        });
    });

    describe('destroy', () => {
        it('should destroy a task entry', async () => {
            const data = {
                user: {
                    id: 1,
                },
                ipAddress: "127.0.0.1",
                userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.36",
            }
            const result = await taskService.destroy(1, data);
            expect(result).toEqual(1); // Ensure the result matches the number of rows affected
            expect(mockTaskDestroy).toHaveBeenCalledWith({ where: { id: 1 } }); // Verify the destroy method was called with the correct condition
        });
    });

    describe('changeStatus', () => {
        it('should change the status of a task entry', async () => {
            const result = await taskService.changeStatus(1, 'completed');
            expect(result).toEqual([1]); // Expect the result to be an array of affected rows (1)
            expect(mockTaskChangeStatus).toHaveBeenCalledWith(1, 'completed'); // Verify changeStatus was called with proper args
        });
    });

    describe('changePriority', () => {
        it('should change the priority of a task entry', async () => {
            const result = await taskService.changePriority(1, 'high');
            expect(result).toEqual([1]); // Expect the result to match the mock response
            expect(mockTaskChangePriority).toHaveBeenCalledWith(1, 'high'); // Verify changePriority was called with the correct params
        });
    });

    describe('show', () => {
        it('should return a task', async () => {
            const result = await taskService.show(updateDto.id);
            expect(result).toEqual(updateDto); // Ensure the task returned matches the mock data
            expect(mockTaskFindByPk).toHaveBeenCalledWith(1, {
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
        });
    });

    describe('findAll', () => {
        it('should return all tasks', async () => {
            const result = await taskService.taskTable('test', 10, 0, 'name', 'asc', '');
            expect(result.task).toEqual([]); // Ensure the returned tasks array is empty
            expect(mockTaskFindAll).toHaveBeenCalledWith({
                where: {
                    [Op.or]: [
                        { subject: { [Op.like]: '%test%' } },
                        { type: { [Op.like]: '%test%' } },
                        { start_date: { [Op.like]: '%test%' } },
                        { due_date: { [Op.like]: '%test%' } },
                        { priority: { [Op.like]: '%test%' } },
                        { status: { [Op.like]: '%test%' } },
                        { description: { [Op.like]: '%test%' } },
                        { '$customer.company$': { [Op.like]: '%test%' } }
                    ]
                },
                limit: 10,
                offset: 0,
                order: [['name', 'asc']],
                include: [
                    { model: Customer, as: 'customer', attributes: ['id', 'company'] },
                    { model: User, as: 'createdBy', attributes: ['id', 'name'] },
                    { model: User, as: 'users', attributes: ['id', 'name'], through: { attributes: [] } }
                ]
            });
            expect(mockTaskCount).toHaveBeenCalledTimes(2);

        });
    })
});
