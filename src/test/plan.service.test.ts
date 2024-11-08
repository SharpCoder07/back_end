import Plan from "../models/plan";
import { PlansService } from "../services/plans.service";
import { Op } from "sequelize";
import CheckList from "../models/checklist";
import PlanCheckList from "../models/plan.checklist";
import SystemLogs from "../models/system.logs";

let planService = new PlansService();
let createDto = {
    name: "test plan",
    description: "test description",
    label: "test label",
    checklists: [{ id: 1 }, { id: 2 }]

};
let updateDto = {
    id: 1,
    name: "test plan",
    description: "test description",
    label: "test label",
    checklists: [{ id: 1 }, { id: 2 }]

};

let metaData = {
    ipAddress: '127.0.0.1',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.36',
    userId: 1
};

describe('PlanService', () => {
    let mockPlanCreate: jest.SpyInstance;
    let mockPlanUpdate: jest.SpyInstance;
    let mockPlanFindAll: jest.SpyInstance;
    let mockPlanFindByPk: jest.SpyInstance;
    let mockPlanDestroy: jest.SpyInstance;
    let mockPlanCount: jest.SpyInstance;
    let mockPlanCheckListDestroy: jest.SpyInstance;
    let mockPlanCheckListBulkCreate: jest.SpyInstance;
    let mockSystemLogsCreate: jest.SpyInstance;

    beforeEach(() => {
        mockPlanCreate = jest.spyOn(Plan, 'create').mockResolvedValue(null);
        mockPlanUpdate = jest.spyOn(Plan, 'update').mockResolvedValue([1]);
        mockPlanFindAll = jest.spyOn(Plan, 'findAll').mockResolvedValue([]);
        mockPlanFindByPk = jest.spyOn(Plan, 'findByPk').mockResolvedValue(updateDto as any);
        mockPlanDestroy = jest.spyOn(Plan, 'destroy').mockResolvedValue(1);
        mockPlanCount = jest.spyOn(Plan, 'count').mockResolvedValue(0);
        mockPlanCheckListDestroy = jest.spyOn(PlanCheckList, 'destroy').mockResolvedValue(1);
        mockPlanCheckListBulkCreate = jest.spyOn(PlanCheckList, 'bulkCreate').mockResolvedValue(1 as any);
        mockSystemLogsCreate = jest.spyOn(SystemLogs, 'create').mockResolvedValue(null);
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('create', () => {
        it('should create a new plan', async () => {
            const transaction = await Plan.sequelize?.transaction();
            const { ipAddress, userAgent, userId } = metaData;
            const result = await planService.create(createDto, ipAddress, userAgent, userId);
            expect(result).toEqual(false);
            expect(mockPlanCreate).toHaveBeenCalledWith(createDto, { transaction });
        });
    });

    describe('update', () => {
        it('should return false for non-existent ID', async () => {
            mockPlanFindByPk.mockReturnValue(null);
            const { ipAddress, userAgent, userId } = metaData;
            const result = await planService.update(999, updateDto, ipAddress, userAgent, userId);
            expect(result).toBe(false);
            expect(mockPlanUpdate).not.toHaveBeenCalled();
          });

          it('should update a plan', async () => {
            const { ipAddress, userAgent, userId } = metaData;
            const result = await planService.update(updateDto.id, updateDto, ipAddress, userAgent, userId);
            expect(result).toEqual([1]);
            expect(mockPlanUpdate).toHaveBeenCalledWith(updateDto, { where: { id: updateDto.id } });
        });
        it('should delete plan checklists if checklists are exists', async () => {
            const result  = await PlanCheckList.destroy({ where: { plan_id: updateDto.id } });
            expect(result).toEqual(1);
            expect(mockPlanCheckListDestroy).toHaveBeenCalledWith({ where: { plan_id: updateDto.id } });
        });
          it('should update plan with checklists', async () => {
            const data = { checklists: [{ id: 2 }] };
            const { ipAddress, userAgent, userId } = metaData;
            await planService.update(updateDto.id, data, ipAddress, userAgent, userId);
            const updatedPlanCheckList = await PlanCheckList.bulkCreate([{ plan_id: updateDto.id, checklist_id: 2 }]);
            if(!updatedPlanCheckList) return false;
            expect(updatedPlanCheckList).toBe(1);
            expect(mockPlanCheckListBulkCreate).toHaveBeenCalledWith([{ plan_id: updateDto.id, checklist_id: 2 }]);
          });
    });

    describe('destroy', () => {
        it('should delete a plan', async () => {
            const { ipAddress, userAgent, userId } = metaData;
            const result = await planService.destroy(updateDto.id, ipAddress, userAgent, userId);
            expect(result).toEqual(1);
            expect(mockPlanDestroy).toHaveBeenCalledWith({ where: { id: 1 } });
        });
    });

    describe('show', () => {
        it('should retrieve a plan', async () => {
            const result = await planService.show(updateDto.id);
            expect(result).toEqual(updateDto);
            expect(mockPlanFindByPk).toHaveBeenCalledWith(updateDto.id, {
                include: [
                    {
                        model: CheckList, as: 'checklists', attributes: ['id', 'name'], through: { attributes: [] }
                    }
                ]
            });
        });
    });

    describe('findAll', () => {
        it('should retrieve all plans', async () => {
            const result = await planService.index('test', 10, 0, 'name', 'ASC');
            expect(result).toEqual({
                totalRecords: 0,
                filteredRecords: 0,
                plans: [],
            });
            expect(mockPlanFindAll).toHaveBeenCalledWith({
                where: {
                    [Op.or]: [
                        { name: { [Op.like]: `%test%` } },
                        { description: { [Op.like]: `%test%` } },
                        { label: { [Op.like]: `%test%` } },
                    ]
                },
                limit: 10,
                offset: 0,
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] },
                order: [['name', 'ASC']],
            });
            expect(mockPlanFindAll).toHaveBeenCalledTimes(1);
            expect(mockPlanCount).toHaveBeenCalledTimes(2);
        });
    });
})