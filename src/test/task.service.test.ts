import { Task } from '../models/task';
import { TaskService } from '../services/task.service';
import { CreateTaskDto } from '../dto/task/task.create.dto';
import { UpdateTaskDto } from '../dto/task/task.update.dto';
import { Company } from '../models/company';
import { Op } from 'sequelize';

const taskService = new TaskService();

const createDto: CreateTaskDto = {
    subject: 'Task 1',
    description: 'Task 1 description',
    status: 'completed',
    priority: 'low',
    start_date: new Date('2022-01-01'),
    due_date: new Date('2022-01-02'),
    type: 'public',
    tags: ['tag1', 'tag2'],
    attachment: 'attachment1',
    created_by: 1,
    company_id: 1
};

const updateDto : UpdateTaskDto = {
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
    company_id: 2
};
const metadata = {
    ipAddress: '127.0.0.1',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.36',
    userId: 1,
};

describe('TaskService', () => {
    let mockTaskCreate: jest.SpyInstance;
    let mockTaskUpdate: jest.SpyInstance;
    let mockTaskFindAll: jest.SpyInstance;
    let mockTaskFindByPk: jest.SpyInstance;
    let mockTaskDestroy: jest.SpyInstance;
    let mockTaskChangeStatus: jest.SpyInstance;
    let mockTaskChangePriority: jest.SpyInstance;

    beforeEach(() => {
        // Mock the methods of the Task model
        // We are using jest.spyOn() to mock the methods of the Task model
        // This allows us to control the output of the methods and assert that they are called with the correct arguments
        // .mockResolvedValue() is used to specify the value that the method should resolve with
        // We are using 'as any' to tell TypeScript to ignore the type of the resolved value
        // This is necessary because the type of the resolved value is not the same as the type of the method itself
        mockTaskCreate = jest.spyOn(Task, 'create').mockResolvedValue({id:1, ...createDto} as any);
        mockTaskUpdate = jest.spyOn(Task, 'update').mockResolvedValue([1, [updateDto]] as any);
        mockTaskFindAll = jest.spyOn(Task, 'findAll').mockResolvedValue([]);
        mockTaskFindByPk = jest.spyOn(Task, 'findByPk').mockResolvedValue(updateDto as any);
        mockTaskDestroy = jest.spyOn(Task, 'destroy').mockResolvedValue(1);
        mockTaskChangeStatus = jest.spyOn(Task, 'update').mockResolvedValue([1, [updateDto]] as any);
        mockTaskChangePriority = jest.spyOn(Task, 'update').mockResolvedValue([1, [updateDto]] as any);
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    describe('create', () => {
        it('should create a new task entry', async () => {
            const { ipAddress, userAgent, userId } = metadata;
            const result = await taskService.create(createDto, ipAddress, userAgent, userId);
            expect(result).toEqual({ id: 1, ...createDto });
            expect(mockTaskCreate).toHaveBeenCalledWith(createDto);
        });
    });

    describe('update', () => {
        it('should update a task entry', async () => {
            const { ipAddress, userAgent, userId } = metadata;
            const result = await taskService.update(updateDto.id, updateDto, ipAddress, userAgent, userId);
            expect(result).toEqual(updateDto);
            expect(mockTaskFindByPk).toHaveBeenCalledWith(updateDto.id);
            expect(mockTaskUpdate).toHaveBeenCalledWith({ ...updateDto }, { where: { id: updateDto.id } });
        });
    });

    describe('destroy', () => {
        it('should destroy a task entry', async () => {
            const { ipAddress, userAgent, userId } = metadata;
            const result = await taskService.destroy(updateDto.id, ipAddress, userAgent, userId);
            expect(result).toEqual(1);
            expect(mockTaskDestroy).toHaveBeenCalledWith({ where: { id: 1 } });
        });
    });

    describe('changeStatus', () => {
        it('should change the status of a task entry', async () => {
            const { ipAddress, userAgent, userId } = metadata;
            const result = await taskService.changeStatus(updateDto.id, 'completed', ipAddress, userAgent, userId);
            expect(result).toEqual(1);
            expect(mockTaskChangeStatus).toHaveBeenCalledWith({ status: 'completed' }, { where: { id: updateDto.id } });
        });
    });

    describe('changePriority', () => {
        it('should change the priority of a task entry', async () => {
            const { ipAddress, userAgent, userId } = metadata;
            const result = await taskService.changePriority(Number(updateDto.id), 'high', ipAddress, userAgent, userId);
            expect(result).toEqual(1);
            expect(mockTaskChangePriority).toHaveBeenCalledWith({ priority: 'high' }, { where: { id: 1 } });
        });
    });

    describe('show', () => {
        it('should return a task', async () => {
            const result = await taskService.show(updateDto.id);
            expect(result).toEqual(updateDto);
            expect(mockTaskFindByPk).toHaveBeenCalledWith(1, {
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] },
                include: [
                    {
                        model: Company,
                        as: 'company',
                        attributes: ['id', 'company'],
                    },
                ]
            });
        }
        );
    });

    it('should return an array of tasks', async () => {
        const result = await taskService.taskTable('test', 10, 0, 'name', 'asc', '');
        expect(result.task).toEqual([]);
        expect(mockTaskFindAll).toHaveBeenCalledWith({
            where: {
                [Op.or]: [
                    { subject: { [Op.like]: `%test%` } },
                    { type: { [Op.like]: `%test%` } },
                    { start_date: { [Op.like]: `%test%` } },
                    { due_date: { [Op.like]: `%test%` } },
                    { priority: { [Op.like]: `%test%` } },
                    { status: { [Op.like]: `%test%` } },
                    { description: { [Op.like]: `%test%` } },
                    { '$company.company$': { [Op.like]: `%test%` } }
                ]
            },
            limit: 10,
            offset: 0,
            order: [['name', 'asc']],
            attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] },
            include: [
                {
                    model: Company,
                    as: 'company',
                    attributes: ['id', 'company'],
                }
            ]
        });
    });
})