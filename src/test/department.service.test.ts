import { Department } from "../models/department";
import { DepartmentService } from "../services/department.service";
import { DepartmentRepository } from "../repositories/department.repository";
import { DepartmentUpdateDto } from "../dto/department/department.update.dto";
import { DepartmentCreateDto } from "../dto/department/department.create.dto";
import { Op } from "sequelize";

// Create instances of the repository and service
const departmentRepository = new DepartmentRepository();
const departmentService = new DepartmentService(departmentRepository);

// Define test data
const dto: DepartmentCreateDto = {
    name: 'Test Department',
    description: 'Test Description',
};
const updateDto: DepartmentUpdateDto = {
    id: 1,
    name: 'Updated Department',
    description: 'Updated Description',
};
const metadata = {
    ipAddress: '127.0.0.1',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.36',
    userId: 1,
};

describe('DepartmentService', () => {
    // Declare these values to hold the spy instances of the Department model methods.
    // We need to hold these values so that we can restore the original implementation
    // after each test using `jest.restoreAllMocks()`.
    let mockDepartmentCreate: jest.SpyInstance;
    let mockDepartmentUpdate: jest.SpyInstance;
    let mockDepartmentFindAll: jest.SpyInstance;
    let mockDepartmentFindByPk: jest.SpyInstance;
    let mockDepartmentDestroy: jest.SpyInstance;

    beforeEach(() => {
        // Mock the methods of the Department model
        // We are using jest.spyOn() to mock the methods of the Department model
        // This allows us to control the output of the methods and assert that they are called with the correct arguments
        // .mockResolvedValue() is used to specify the value that the method should resolve with
        // We are using 'as any' to tell TypeScript to ignore the type of the resolved value
        // This is necessary because the type of the resolved value is not the same as the type of the method itself
        mockDepartmentCreate = jest.spyOn(Department, 'create').mockResolvedValue(dto as any);
        mockDepartmentUpdate = jest.spyOn(Department, 'update').mockResolvedValue([1]);
        mockDepartmentFindAll = jest.spyOn(Department, 'findAll').mockResolvedValue([]);
        mockDepartmentFindByPk = jest.spyOn(Department, 'findByPk').mockResolvedValue(updateDto as any);
        mockDepartmentDestroy = jest.spyOn(Department, 'destroy').mockResolvedValue(1);
    });

    afterEach(() => {
        jest.restoreAllMocks(); // Restore original implementation after each test
    });

    describe('create', () => {
        it('should create a new department entry', async () => {
            const { ipAddress, userAgent, userId } = metadata;
            const result = await departmentService.create(dto, ipAddress, userAgent, userId);
            expect(result).toEqual(dto);
            expect(mockDepartmentCreate).toHaveBeenCalledWith(dto);
        });
    });

    describe('update', () => {
        it('should update an existing department entry', async () => {
            const { ipAddress, userAgent, userId } = metadata;
            const result = await departmentService.update(updateDto.id, updateDto, ipAddress, userAgent, userId);

            // The result should now return the updated department object
            expect(result).toEqual(updateDto);
            expect(mockDepartmentUpdate).toHaveBeenCalledWith(
                {
                    name: 'Updated Department',
                    description: 'Updated Description',
                    // Exclude the 'id' field here, as it's part of the `where` clause.
                },
                { where: { id: 1 }, returning: false }
            );
            expect(mockDepartmentFindByPk).toHaveBeenCalledWith(1);
        });

        it('should return null if no designation is found for update', async () => {
            // Mock findByPk to return null (designation not found)
            mockDepartmentFindByPk.mockResolvedValue(null);
            const { ipAddress, userAgent, userId } = metadata;
            const result = await departmentService.update(updateDto.id, updateDto, ipAddress, userAgent, userId);

            // Should return null if no designation was found
            expect(result).toBeNull();
            expect(mockDepartmentFindByPk).toHaveBeenCalledWith(1);
        });
    });

    describe('destroy', () => {
        it('should destroy an existing department entry', async () => {
            const { ipAddress, userAgent, userId } = metadata;
            const result = await departmentService.delete(1, ipAddress, userAgent, userId);
            expect(result).toEqual(1);
            expect(mockDepartmentDestroy).toHaveBeenCalledWith({ where: { id: 1 } });
        });
    });

    describe('designationTable', () => {
        it('should get designation table', async () => {
            // Mock the findAll method to return a sample result
            mockDepartmentFindAll.mockResolvedValue([]);

            const result = await departmentService.departmentTable('test', 10, 0, 'name', 'asc', '');

            expect(mockDepartmentFindAll).toHaveBeenCalledWith({
                where: {
                    [Op.or]: [
                        { name: { [Op.like]: `%test%` } },
                        { description: { [Op.like]: `%test%` } }
                    ]
                },
                limit: 10,
                offset: 0,
                order: [['name', 'asc']],
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] }
            });
        });
    });
})