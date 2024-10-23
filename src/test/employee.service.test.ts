import Employee from "../models/employee";
import { EmployeeService } from "../services/employee.service";
import Department from "../models/department";
import Designation from "../models/designation";
import Company from "../models/company";
import { Op, where } from "sequelize";

const employeeService = new EmployeeService();

const createDto = {
    first_name: 'John',
    last_name: 'Doe',
    email: 'pCQZM@example.com',
    phone_no: '1234567890',
    department_id: 1,
    designation_id: 1,
    company_id: 1,
    gender: 'male',
    avatar: 'https://example.com/avatar.png'
};

const updateDto = {
    id: 1,
    first_name: 'John',
    last_name: 'Doe',
    email: 'pCQZM@example.com',
    phone_no: '1234567890',
    gender: 'male',
    avatar: 'https://example.com/avatar.png',
    company_id: 1,
    department_id: 1,
    designation_id: 1,
};
const metadata = {
    ipAddress: '127.0.0.1',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.36',
    userId: 1,
};

describe('EmployeeService', () => {
    let mockEmployeeCreate: jest.SpyInstance;
    let mockEmployeeUpdate: jest.SpyInstance;
    let mockEmployeeFindAll: jest.SpyInstance;
    let mockEmployeeFindByPk: jest.SpyInstance;
    let mockEmployeeDestroy: jest.SpyInstance;

    beforeEach(() => {
        mockEmployeeCreate = jest.spyOn(Employee, 'create').mockResolvedValue(null);
        mockEmployeeUpdate = jest.spyOn(Employee, 'update').mockResolvedValue([1]);
        mockEmployeeFindAll = jest.spyOn(Employee, 'findAll').mockResolvedValue([]);
        mockEmployeeFindByPk = jest.spyOn(Employee, 'findByPk').mockResolvedValue(updateDto as any);
        mockEmployeeDestroy = jest.spyOn(Employee, 'destroy').mockResolvedValue(null as any);
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    describe('create', () => {
        it('should create a new employee', async () => {
            const { ipAddress, userAgent, userId } = metadata;
            const result = await employeeService.create(createDto, ipAddress, userAgent, userId);
            expect(result).toEqual(null);
            expect(mockEmployeeCreate).toHaveBeenCalledWith(createDto);
        });
    });

    describe('update', () => {
        it('should update an existing employee', async () => {
            const { ipAddress, userAgent, userId } = metadata;
            const result = await employeeService.update(updateDto.id, updateDto, ipAddress, userAgent, userId);
            
            // Check that the result is the updated employee data
            expect(result).toEqual(expect.objectContaining(updateDto));
    
            // Since you are now using instance.update, you may not need to check for mockEmployeeUpdate
            // Instead, you should check that findByPk was called with the correct ID
            expect(mockEmployeeFindByPk).toHaveBeenCalledWith(updateDto.id);
        });
    });

    describe('findAll', () => {
        it('should return an array of employees', async () => {
            mockEmployeeFindAll.mockResolvedValue([]);
            const result = await employeeService.employeeTable('test', 10, 0, 'name', 'asc', '');
            expect(mockEmployeeFindAll).toHaveBeenCalledWith({
                where: {
                    [Op.or]: [
                        { first_name: { [Op.like]: `%test%` } },
                        { last_name: { [Op.like]: `%test%` } },
                        { email: { [Op.like]: `%test%` } },
                        { phone_no: { [Op.like]: `%test%` } },
                        { gender: { [Op.like]: `%test%` } },
                        {
                            [Op.or]: [
                                { '$department.name$': { [Op.like]: `%test%` } },
                                { '$designation.name$': { [Op.like]: `%test%` } },
                                { '$company.company$': { [Op.like]: `%test%` } }
                            ]
                        }
                    ]
                },
                limit: 10,
                offset: 0,
                order: [['name', 'asc']],
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] },
                include: [
                    {
                        model: Department,
                        as: 'department',
                        attributes: ['id', 'name'],
                    },
                    {
                        model: Designation,
                        as: 'designation',
                        attributes: ['id', 'name'],
                    },
                    {
                        model: Company,
                        as: 'company',
                        attributes: ['id', 'company'],
                    }
                ]
            });
        });
    });

    describe('findOne', () => {
        it('should return an employee by id', async () => {
            // Call the service method with the employee ID
            const result = await employeeService.show(1);
    
            // Assert that the correct employee data is returned
            expect(result).toEqual(updateDto);
    
            // Verify that findByPk is called with the correct parameters
            expect(mockEmployeeFindByPk).toHaveBeenCalledWith(1, {
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] },
                include: [
                    {
                        model: Designation,
                        as: 'designation',
                        attributes: ['id', 'name'],
                    },
                    {
                        model: Department,
                        as: 'department',
                        attributes: ['id', 'name'],
                    },
                    {
                        model: Company,
                        as: 'company',
                        attributes: ['id', 'company'],
                    },
                ],
            });
    
            // Restore the mock
            mockEmployeeFindByPk.mockRestore();
        });
    
        it('should return false if employee not found', async () => {
            // Mock findByPk to return null for a non-existing employee
            const mockEmployeeFindByPk = jest.spyOn(Employee, 'findByPk').mockResolvedValue(null);
    
            // Call the service method with a non-existing ID
            const result = await employeeService.show(999); // Non-existing ID
    
            // Assert that the result is false
            expect(result).toBe(false);
    
            // Restore the mock
            mockEmployeeFindByPk.mockRestore();
        });
    });

    describe('destroy', () => {
        it('should destroy an employee', async () => {
            mockEmployeeDestroy.mockResolvedValue(1);  // Simulate successful deletion
            const { ipAddress, userAgent, userId } = metadata;
            const result = await employeeService.destroy(updateDto.id, ipAddress, userAgent, userId);
            expect(result).toEqual(1);
            expect(mockEmployeeDestroy).toHaveBeenCalledWith({ where: { id: updateDto.id } });
        });
    
        it('should return false if employee not found', async () => {
            mockEmployeeDestroy.mockResolvedValue(0);  // Simulate no deletion
            const { ipAddress, userAgent, userId } = metadata;
            const result = await employeeService.destroy(999, ipAddress, userAgent, userId); // Non-existing ID
            expect(result).toBe(false);
            expect(mockEmployeeDestroy).toHaveBeenCalledWith({ where: { id: 999 } });
        });
    });
    

})