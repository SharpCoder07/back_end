import { Task } from '../models/task';
import { TaskService } from '../services/task.service';
import { Op, Sequelize } from 'sequelize';
import User from '../models/user';
import SystemLogs from '../models/system.logs';
import Company from '../models/company';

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
    created_by: 1,
    company_id: 1,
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
    created_by: 1,
    company_id: 2,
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
    let mockTaskStatusCount: jest.SpyInstance;

    beforeEach(() => {
        mockTaskCreate = jest.spyOn(Task, 'create').mockResolvedValue(createDto as any);
        mockTaskUpdate = jest.spyOn(Task, 'update').mockResolvedValue(updateDto as any);
        mockTaskFindAll = jest.spyOn(Task, 'findAll').mockResolvedValue([]);
        mockTaskFindByPk = jest.spyOn(Task, 'findByPk').mockResolvedValue(updateDto as any);
        mockTaskDestroy = jest.spyOn(Task, 'destroy').mockResolvedValue(1);
        mockTaskChangeStatus = jest.spyOn(taskService, 'changeStatus').mockResolvedValue([1]);
        mockTaskChangePriority = jest.spyOn(taskService, 'changePriority').mockResolvedValue([1]);
        mockSystemLogsCreate = jest.spyOn(SystemLogs, 'create').mockResolvedValue(1);
        mockTaskCount = jest.spyOn(Task, 'count').mockResolvedValue(0);
        mockTaskStatusCount = jest.spyOn(Task, 'count').mockResolvedValue(0);
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    describe('create', () => {
        it('should create a new task entry', async () => {
            const result = await taskService.create(createDto);
            expect(result).toEqual(updateDto);
            expect(mockTaskCreate).toHaveBeenCalledWith(createDto);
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
        });
    });

    describe('findAll', () => {
        it('should return all tasks with search query', async () => {
            const search = 'test';

            const expectedCounts = [
                { status: 'not_started', count: 0 },
                { status: 'in_progress', count: 0 },
                { status: 'completed', count: 0 },
                { status: 'on_hold', count: 0 },
                { status: 'canceled', count: 0 },
                { status: 'awaiting_feedback', count: 0 },
                { status: 'testing', count: 0 },
                { status: 'total', count: 0 } // Sum of all counts above
            ];

            // Mock Task.count to simulate:
            mockTaskCount.mockResolvedValueOnce(0); // totalRecords
            mockTaskCount.mockResolvedValueOnce(0); // filteredRecords
            mockTaskCount.mockResolvedValueOnce(0); // for pagination metadata

            // Mock Task.findAll to return empty task list
            mockTaskFindAll.mockResolvedValue([]);

            // Mock Task.count (status breakdown)
            mockTaskStatusCount.mockResolvedValue([
                { status: 'not_started', count: 0 },
                { status: 'in_progress', count: 0 },
                { status: 'completed', count: 0 },
                { status: 'on_hold', count: 0 },
                { status: 'canceled', count: 0 },
                { status: 'awaiting_feedback', count: 0 },
                { status: 'testing', count: 0 }
            ]);
            const attributes = {
                search: search,
                limit: 20,
                offset: 0,
                sortBy: 'name',
                sortOrder: 'asc',
                filters: '',
                user: {
                    id: 1
                },
            };
            const result = await taskService.findAll(attributes);

            expect(result).toEqual({
                totalRecords: 0,
                filteredRecords: 0,
                totalPages: 0,
                currentPage: 1,
                perPage: 20,
                hasNextPage: false,
                hasPrevPage: false,
                task: [],
                counts: expectedCounts
            });

            // Optional: You can add an assertion on the exact `where` clause if needed
            expect(mockTaskFindAll).toHaveBeenCalledWith(expect.objectContaining({
                where: {
                    [Op.or]: expect.any(Array)
                },
                limit: 10,
                offset: 0,
                order: [['name', 'asc']],
                include: expect.any(Array)
            }));

            expect(mockTaskCount).toHaveBeenCalledTimes(3);
            expect(mockTaskStatusCount).toHaveBeenCalledTimes(3);
        });
    });

});
