import Designation from "../models/designation";
import { DesignationService } from "../services/designation.service";
import { Op } from "sequelize";
import SystemLogs from '../models/system.logs';
import Department from "../models/department";
import User from "../models/user";

// Create instances of the repository and service
const designationService = new DesignationService();

// Define test data
const dto = {
    name: 'Test Designation',
    department_id: 1,
    description: 'Test Description',
    user: {
        id: 1
    }
};
const updateDto = {
    id: 1,
    name: 'Updated Designation',
    department_id: 1,
    description: 'Updated Description',
    user: {
        id: 1
    }
};

const logData = {
    ipAddress: '127.0.0.1',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.36',
    user: {
        id: 1
    },
};

describe('DesignationService', () => {
    let mockDesignationCreate: jest.SpyInstance;
    let mockDesignationUpdate: jest.SpyInstance;
    let mockDesignationFindAll: jest.SpyInstance;
    let mockDesignationFindByPk: jest.SpyInstance;
    let mockDesignationDestroy: jest.SpyInstance;
    let mockSystemLogsCreate: jest.SpyInstance;
    let mockDesignationCount: jest.SpyInstance;
    let mockDesignationFindOne: jest.SpyInstance;
    let mockUserFindAll: jest.SpyInstance;

    beforeEach(() => {
        mockDesignationCreate = jest.spyOn(Designation, 'create').mockResolvedValue(dto as any);
        mockDesignationUpdate = jest.spyOn(Designation, 'update').mockResolvedValue([1]);
        mockDesignationFindAll = jest.spyOn(Designation, 'findAll').mockResolvedValue([]);
        mockDesignationFindByPk = jest.spyOn(Designation, 'findByPk').mockResolvedValue(updateDto as any);
        mockDesignationDestroy = jest.spyOn(Designation, 'destroy').mockResolvedValue(1);
        mockSystemLogsCreate = jest.spyOn(SystemLogs, 'create').mockResolvedValue(1);
        mockDesignationCount = jest.spyOn(Designation, 'count').mockResolvedValue(0);
        mockDesignationFindOne = jest.spyOn(Designation, 'findOne').mockResolvedValue(null);
        mockUserFindAll = jest.spyOn(User, 'findAll').mockResolvedValue([]);
    });

    afterEach(() => {
        jest.restoreAllMocks(); // Restore original implementation after each test
    });

    const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
    } as unknown as Response;

    describe('create', () => {
        it('should throw an error if designation already exists', async () => {
            mockDesignationFindOne.mockResolvedValue(dto as any);
            await expect(designationService.create(dto)).rejects.toThrow('Designation with this department already exist');
        });

        it('should create a new designation entry', async () => {
            const result = await designationService.create(dto);
            expect(result).toEqual(dto);
            expect(mockDesignationCreate).toHaveBeenCalledWith(dto);
        });
    });

    describe('update', () => {
        it('should update an existing designation entry', async () => {
            const result = await designationService.update(Number(updateDto.id), updateDto);
            expect(result).toEqual([1]);
            expect(mockDesignationUpdate).toHaveBeenCalledWith(updateDto, { where: { id: updateDto.id } });
            expect(mockDesignationFindByPk).toHaveBeenCalledWith(1);
        });

        it('should return false if no designation is found for update', async () => {
            mockDesignationUpdate.mockResolvedValue([0]);
            const result = await designationService.update(999, updateDto);
            expect(result).toEqual([0]);
            expect(mockDesignationUpdate).toHaveBeenCalledWith(updateDto, { where: { id: 999 } });
        });
    });

    describe('designationTable', () => {
        it('should get designation table', async () => {
            mockDesignationFindAll.mockResolvedValue([]);
            const result = await designationService.designationTable('test', 10, 0, 'name', 'asc', '');
            expect(result).toEqual({
                designation: [],
                filteredRecords: 0,
                totalRecords: 0,
            });
            expect(mockDesignationFindAll).toHaveBeenCalledWith({
                where: {
                    [Op.or]: [
                        { name: { [Op.like]: `%test%` } },
                        { description: { [Op.like]: `%test%` } }
                    ]
                },
                limit: 10,
                offset: 0,
                order: [['name', 'asc']],
                include: [
                    {
                        model: Department,
                        as: 'department',
                        attributes: ['id', 'name'],
                    }
                ]
            });
            expect(mockDesignationFindAll).toHaveBeenCalledTimes(1);
            expect(mockDesignationCount).toHaveBeenCalledTimes(2);
        });
    });

    describe('delete', () => {
        it('should throw an error if designation does not exist', async () => {
            mockDesignationFindByPk.mockResolvedValue(null);
            await expect(designationService.delete(1, logData)).rejects.toThrow('Designation not found');
         });
        it('should throw an error if designation is assigned to users', async () => {
            mockUserFindAll.mockResolvedValue([{ id: 1 }]);
            await expect(designationService.delete(1, logData)).rejects.toThrow('Cannot delete designation because it is assigned to users.');
        });
        it('should delete an existing designation entry', async () => {
            const result = await designationService.delete(1, logData);
            expect(result).toBe(1);
            expect(mockDesignationDestroy).toHaveBeenCalledWith({ where: { id: 1 } });
        });
    });

    describe('show', () => {
        it('should retrieve a designation', async () => {
            const result = await designationService.show(1);
            expect(result).toEqual(updateDto);
            expect(mockDesignationFindByPk).toHaveBeenCalledWith(1, {
                include: [
                    {
                        model: Department,
                        as: 'department',
                        attributes: ['id', 'name'],
                    }
                ]
            });
        });
    });
});
