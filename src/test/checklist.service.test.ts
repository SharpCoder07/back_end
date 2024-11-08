import { CheckListService } from "../services/checklists.service";
import { Op } from "sequelize";
import { CheckListCreateDto } from "../dto/checklist/checklists.create.dto";
import { CheckListsUpdateDto } from "../dto/checklist/checklists.update.dto";
import  CheckList  from "../models/checklist";
import Group from "../models/group";
import SystemLogs from "../models/system.logs";

let checklistService = new CheckListService();
let createDto: CheckListCreateDto = {
    name: "test checklist",
    description: "test description",
    label: "test label",
    group_id: 1,
};
let updateDto: CheckListsUpdateDto = {
    id: 1,
    name: "test checklist",
    description: "test description",
    label: "test label",
    group_id: 1,
};
let metData = {
    ipAddress: '127.0.0.1',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.36',
    userId: 1
}
describe('CheckListService', () => {
    let mockCheckListCreate: jest.SpyInstance;
    let mockCheckListUpdate: jest.SpyInstance;
    let mockCheckListFindAll: jest.SpyInstance;
    let mockCheckListFindOne: jest.SpyInstance;
    let mockCheckListDestroy: jest.SpyInstance;
    let mockCheckListFindByPk: jest.SpyInstance;
    let mockCheckListCount: jest.SpyInstance;
    let mockSystemLogsCreate: jest.SpyInstance;

    beforeEach(() => {
        mockCheckListCreate = jest.spyOn(CheckList, 'create').mockResolvedValue(null);
        mockCheckListUpdate = jest.spyOn(CheckList, 'update').mockResolvedValue([1]);
        mockCheckListFindAll = jest.spyOn(CheckList, 'findAll').mockResolvedValue([]);
        mockCheckListFindOne = jest.spyOn(CheckList, 'findOne').mockResolvedValue(updateDto as any);
        mockCheckListDestroy = jest.spyOn(CheckList, 'destroy').mockResolvedValue(1);
        mockCheckListFindByPk = jest.spyOn(CheckList, 'findByPk').mockResolvedValue(updateDto as any);
        mockCheckListCount = jest.spyOn(CheckList, 'count').mockResolvedValue(0);
        mockSystemLogsCreate = jest.spyOn(SystemLogs, 'create').mockResolvedValue(null);
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    describe('create', () => {
        it('should create a new checklist', async () => {
            const { ipAddress, userAgent, userId } = metData;
            const result = await checklistService.create(createDto, ipAddress, userAgent, userId);
            expect(result).toEqual(false);
            expect(mockCheckListCreate).toHaveBeenCalledWith(createDto);
        });
    });

    describe('update', () => {
        it('should update an existing checklist', async () => {
            const { ipAddress, userAgent, userId } = metData;
            const result = await checklistService.update(updateDto.id, updateDto, ipAddress, userAgent, userId);
            expect(result).toEqual([1]);
            expect(mockCheckListUpdate).toHaveBeenCalledWith({ ...updateDto }, { where: { id: updateDto.id } });
        });
    });

    describe('destroy', () => {
        it('should delete an existing checklist', async () => {
            const { ipAddress, userAgent, userId } = metData;
            const result = await checklistService.delete(updateDto.id, ipAddress, userAgent, userId);
            expect(result).toEqual(1);
            expect(mockCheckListDestroy).toHaveBeenCalledWith({ where: { id: 1 } });
        });
    });

    describe('show', () => {
        it('should retrieve an existing checklist', async () => {
            const result = await checklistService.show(updateDto.id);
            expect(result).toEqual(updateDto);
            expect(mockCheckListFindByPk).toHaveBeenCalledWith(updateDto.id, {
                attributes: ['id', 'group_id', 'label', 'name', 'description'],
                include: [
                    {
                        model: Group,
                        as: 'group',
                        attributes: ['id', 'name']
                    }
                ]
            });
        });
    });

    describe('findAll', () => {
        it('should retrieve all checklists', async () => {
            const result = await checklistService.index('test', 10, 0, 'name', 'asc');
            expect(result).toEqual({
                totalRecords: 0,
                filteredRecords: 0,
                checklists: [],
            });
            expect(mockCheckListFindAll).toHaveBeenCalledWith({
                where: {
                    [Op.or]: [
                        { label: { [Op.like]: `%test%` } },
                        { name: { [Op.like]: `%test%` } },
                        { description: { [Op.like]: `%test%` } },
                    ]
                },
                limit: 10,
                offset: 0,
                include: [
                    {
                        model: Group,
                        as: 'group',
                        attributes: ['id', 'name']
                    }
                ],
                order: [['name', 'ASC']],
            });
            expect(mockCheckListFindAll).toHaveBeenCalledTimes(1);
            expect(mockCheckListCount).toHaveBeenCalledTimes(2);
        });
    });
});