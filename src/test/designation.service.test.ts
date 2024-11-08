import Designation from "../models/designation";
import { DesignationService } from "../services/designation.service";
import { DesignationRepository } from "../repositories/designation.repository";
import { DesignationUpdateDto } from "../dto/designation/designation.update.dto";
import { DesignationCreateDto } from "../dto/designation/designation.create.dto";
import { Op } from "sequelize";

// Create instances of the repository and service
const designationRepository = new DesignationRepository();
const designationService = new DesignationService(designationRepository);

// Define test data
const dto: DesignationCreateDto = {
    name: 'Test Designation',
    department_id: 1,
    description: 'Test Description',
};
const updateDto: DesignationUpdateDto = {
    id: 1,
    name: 'Updated Designation',
    department_id: 1,
    description: 'Updated Description',
};

const metadata = {
    ipAddress: '127.0.0.1',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.36',
    userId: 1,
};

describe('DesignationService', () => {
    // Declare these values to hold the spy instances of the Designation model methods.
    // We need to hold these values so that we can restore the original implementation
    // after each test using `jest.restoreAllMocks()`.
    let mockDesignationCreate: jest.SpyInstance;
    let mockDesignationUpdate: jest.SpyInstance;
    let mockDesignationFindAll: jest.SpyInstance;
    let mockDesignationFindByPk: jest.SpyInstance;
    let mockDesignationDestroy: jest.SpyInstance;

    beforeEach(() => {
        // Mock the methods of the Designation model
        // We are using jest.spyOn() to mock the methods of the Designation model
        // This allows us to control the output of the methods and assert that they are called with the correct arguments
        // .mockResolvedValue() is used to specify the value that the method should resolve with
        // We are using 'as any' to tell TypeScript to ignore the type of the resolved value
        // This is necessary because the type of the resolved value is not the same as the type of the method itself
        mockDesignationCreate = jest.spyOn(Designation, 'create').mockResolvedValue(dto as any);
        mockDesignationUpdate = jest.spyOn(Designation, 'update').mockResolvedValue([1]);
        mockDesignationFindAll = jest.spyOn(Designation, 'findAll').mockResolvedValue([]);
        mockDesignationFindByPk = jest.spyOn(Designation, 'findByPk').mockResolvedValue(updateDto as any);
        mockDesignationDestroy = jest.spyOn(Designation, 'destroy').mockResolvedValue(1);
    });

    afterEach(() => {
        jest.restoreAllMocks(); // Restore original implementation after each test
    });

    describe('create', () => {
        it('should create a new designation entry', async () => {
            const {ipAddress, userAgent, userId } = metadata;
            const result = await designationService.create(dto, ipAddress, userAgent, userId);
            expect(result).toEqual(dto);
            expect(mockDesignationCreate).toHaveBeenCalledWith(dto);
        });
    });

    describe('update', () => {
        it('should update an existing designation entry', async () => {
            const {ipAddress, userAgent, userId } = metadata;

            const result = await designationService.update(Number(updateDto.id), updateDto, ipAddress, userAgent, userId);
    
            // The result should now return the updated designation object
            expect(result).toEqual(updateDto);
            expect(mockDesignationUpdate).toHaveBeenCalledWith(
                {
                    name: 'Updated Designation',
                    department_id: 1,
                    description: 'Updated Description',
                    // Exclude the 'id' field here, as it's part of the `where` clause.
                },
                { where: { id: 1 }, returning: false }
            );
            expect(mockDesignationFindByPk).toHaveBeenCalledWith(1);
        });
    
        it('should return null if no designation is found for update', async () => {
            // Mock findByPk to return null (designation not found)
            mockDesignationFindByPk.mockResolvedValue(null);
            const {ipAddress, userAgent, userId } = metadata;

            const result = await designationService.update(Number(updateDto.id), updateDto, ipAddress, userAgent, userId);
    
            // Should return null if no designation was found
            expect(result).toBeNull();
            expect(mockDesignationFindByPk).toHaveBeenCalledWith(1);
        });
    });    

    describe('designationTable', () => {
        it('should get designation table', async () => {
            // Mock the findAll method to return a sample result
            mockDesignationFindAll.mockResolvedValue([]);

            const result = await designationService.designationTable('test', 10, 0, 'name', 'asc', '');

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
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] }
            });
        });
    });

    describe('delete', () => {
        it('should delete an existing designation entry', async () => {
            const {ipAddress, userAgent, userId } = metadata;

            const result = await designationService.delete(1, ipAddress, userAgent, userId);

            // Expect the result to be 1 from the mock
            expect(result).toBe(1);

            expect(mockDesignationDestroy).toHaveBeenCalledWith({ where: { id: 1 } });
        });
    });

});
