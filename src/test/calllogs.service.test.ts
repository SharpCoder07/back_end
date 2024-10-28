import CallLogs from '../models/call.logs';
import { CallLogsService } from '../services/calllogs.service';
import { CreateCallLogsDto } from '../dto/calllogs/calllogs.create.dto';
import { UpdateCallLogsDto } from '../dto/calllogs/calllogs.update.dto';
import User from '../models/user';
import { Op } from 'sequelize';

let callLogsService = new CallLogsService();
let createDto: CreateCallLogsDto = {
    called_by: 1,
    type: 'profilings',
    type_id: 1,
    remarks: 'test remarks',
    status: 'connected',
    feedback_type: 'positive',
    response: 'interested',
    rescheduled_at: new Date()
};
let updateDto: UpdateCallLogsDto = {
    id: 1,
    called_by: 1,
    type: 'profilings',
    type_id: 1,
    remarks: 'test remarks',
    status: 'connected',
    feedback_type: 'positive',
    response: 'interested',
    rescheduled_at: new Date()
};

describe('CallLogsService', () => {
    let mockCallLogsCreate: jest.SpyInstance;
    let mockCallLogsUpdate: jest.SpyInstance;
    let mockCallLogsFindAll: jest.SpyInstance;
    let mockCallLogsFindByPk: jest.SpyInstance;
    let mockCallLogsDestroy: jest.SpyInstance;
    let mockCallLogsCount: jest.SpyInstance;

    beforeEach(() => {
        mockCallLogsCreate = jest.spyOn(CallLogs, 'create').mockResolvedValue(createDto as any);
        mockCallLogsUpdate = jest.spyOn(CallLogs, 'update').mockResolvedValue([1]);
        mockCallLogsFindAll = jest.spyOn(CallLogs, 'findAll').mockResolvedValue([]);
        mockCallLogsFindByPk = jest.spyOn(CallLogs, 'findByPk').mockResolvedValue(updateDto as any);
        mockCallLogsDestroy = jest.spyOn(CallLogs, 'destroy').mockResolvedValue(1);
        mockCallLogsCount = jest.spyOn(CallLogs, 'count').mockResolvedValue(0);
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('create', () => {
        it('should create a new call log', async () => {
            const result = await callLogsService.create(createDto);
            expect(result).toEqual(createDto);
            expect(mockCallLogsCreate).toHaveBeenCalledWith(createDto);
        });
    });

    describe('update', () => {
        it('should update a call log', async () => {
            const result = await callLogsService.update(updateDto.id, updateDto);
            expect(result).toEqual([1]);
            expect(mockCallLogsFindByPk).toHaveBeenCalledWith(updateDto.id);
            expect(mockCallLogsUpdate).toHaveBeenCalledWith({ ...updateDto }, { where: { id: updateDto.id } });
        });
    });

    describe('findByPk', () => {
        it('should return a call log by ID', async () => {
            const result = await callLogsService.show(updateDto.id);
            expect(result).toEqual(updateDto);
            expect(mockCallLogsFindByPk).toHaveBeenCalledWith(updateDto.id, {
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] },
                include: [{ model: User, as: 'calledBy', attributes: ['id', 'name'] }]
            });
        });
    });

    describe('destroy', () => {
        it('should delete a call log by ID', async () => {
            const result = await callLogsService.destroy(updateDto.id);
            expect(result).toEqual(1);
            expect(mockCallLogsDestroy).toHaveBeenCalledWith({ where: { id: 1 } });
        });
    });

    describe('findAll', () => {
        it('should return all call logs with search query', async () => {
            const result = await callLogsService.index('test', 10, 0, 'name', 'asc');

            expect(result).toEqual({
                totalRecords: 0,
                filteredRecords: 0,
                callLogs: []
            });

            expect(mockCallLogsFindAll).toHaveBeenCalledWith({
                where: {
                    [Op.or]: [
                        { type: { [Op.like]: `%test%` } },
                        { response: { [Op.like]: `%test%` } },
                        { remarks: { [Op.like]: `%test%` } },
                        { feedback_type: { [Op.like]: `%test%` } },
                        { status: { [Op.like]: `%test%` } },
                        { '$calledBy.name$': { [Op.like]: `%test%` } },
                    ]
                },
                limit: 10,
                offset: 0,
                order: [['name', 'asc']],
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] },
                include: [{ model: User, as: 'calledBy', attributes: ['id', 'name'] }]
            });

            expect(mockCallLogsFindAll).toHaveBeenCalledTimes(1);
            expect(mockCallLogsCount).toHaveBeenCalledTimes(2);
        });
    });
});
