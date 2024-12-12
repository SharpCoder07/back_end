import { EmployeeService } from '../services/employee.service';
import { Employee } from '../models/employee';
import SystemLogs from '../models/system.logs';
import { Request, Response } from 'express';
import { Op, where } from 'sequelize';
import Department from '../models/department';
import Designation from '../models/designation';
import Customer from '../models/customer';


const employeeService = new EmployeeService();
const createDto = {
    first_name: 'John',
    last_name: 'Doe',
    email: 'pCQZM@example.com',
    phone_no: '1234567890',
    department_id: 1,
    designation_id: 1,
    customer_id: 1,
    gender: 'male',
    avatar: 'https://example.com/avatar.png',
    user: {
        id: 1
    }
};

const updateDto = {
    id: 1,
    first_name: 'John',
    last_name: 'Doe',
    email: 'pCQZM@example.com',
    phone_no: '1234567890',
    department_id: 1,
    designation_id: 1,
    customer_id: 1,
    gender: 'male',
    avatar: 'https://example.com/avatar.png',
    user: {
        id: 1
    }
};

// jest.mock('../models/employee', () => ({
//     count: jest.fn().mockResolvedValue(0), // Default mock
// }));

describe('EmployeeService', () => {

    let mockEmployeeCreate: jest.SpyInstance;
    let mockEmployeeUpdate: jest.SpyInstance;
    let mockEmployeeFindAll: jest.SpyInstance;
    let mockEmployeeFindByPk: jest.SpyInstance;
    let mockEmployeeDestroy: jest.SpyInstance;

    beforeEach(() => {
        mockEmployeeCreate = jest.spyOn(Employee, 'create').mockResolvedValue(updateDto);
        mockEmployeeUpdate = jest.spyOn(Employee, 'update').mockResolvedValue([1]);
        mockEmployeeFindAll = jest.spyOn(Employee, 'findAll').mockResolvedValue([]);
        mockEmployeeFindByPk = jest.spyOn(Employee, 'findByPk').mockResolvedValue(updateDto as any);
        mockEmployeeDestroy = jest.spyOn(Employee, 'destroy').mockResolvedValue([0] as any);
        jest.spyOn(SystemLogs, 'create').mockResolvedValue({ id: 1 } as SystemLogs);

    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
    } as unknown as Response;

    describe('create', () => {
        it('should create a new employee', async () => {
            const req = { body: { data: createDto } } as unknown as Request;
            const result = await employeeService.create(req.body.data);
            expect(result).toEqual(updateDto);
            expect(mockEmployeeCreate).toHaveBeenCalledWith(createDto);
        });
    });

    describe('update', () => {
        it('should update an existing employee', async () => {
            const req = { body: { data:updateDto } } as unknown as Request;
            const result = await employeeService.update(updateDto.id, updateDto);
            expect(result).toEqual([1]);
            expect(mockEmployeeUpdate).toHaveBeenCalledWith(updateDto,  { where : { id: updateDto.id }} );
        });
    });

    describe('destroy', () => {
        it('should delete an existing employee', async () => {
            const user = { id: 1 }
            const req = { body: { data: updateDto } } as unknown as Request;
            const result = await employeeService.destroy(updateDto.id, req.body.data);
            expect(result).toEqual([0]);
            expect(mockEmployeeDestroy).toHaveBeenCalledWith({ where: { id: 1 } });
        });
    });

    describe('findAll', () => {
        it('should return all employees', async () => {
            const result = await employeeService.employeeTable( '', 10, 0, 'name', 'asc', '');
            expect(result).toEqual([]);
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
                        model: Customer,
                        as: 'customer',
                        attributes: ['id', 'company'],
                    }
                ]
            });
            expect(Employee.count).toHaveBeenCalledWith({ where: {} });

        });
    });

    describe('findByPk', () => {
        it('should return an employee by ID', async () => {
            const result = await employeeService.show(updateDto.id);
            expect(result).toEqual(updateDto);
            expect(mockEmployeeFindByPk).toHaveBeenCalledWith(updateDto.id, {
                attributes: {
                    exclude: ['createdAt', 'updatedAt', 'deletedAt']
                },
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
                        model: Customer,
                        as: 'customer',
                        attributes: ['id', 'company'],
                    },
                ]
            });
        });
    });
});