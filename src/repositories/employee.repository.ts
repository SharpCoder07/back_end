import { BaseRepository } from "./base/base.repository";
import { Employee } from '../models/employee';
import { Op } from 'sequelize';
import Designation from '../models/designation';
import Department from '../models/department';
import Company from '../models/company';

export class EmployeeRepository extends BaseRepository<Employee> {
    public async show(id): Promise<Employee | any> {
        try {
            const result = await Employee.findByPk(id, {
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] }
            });
            if (!result) {
                return false;
            }
            return result;
        } catch (error: Error | any) {
            return error.message;
        }
    }
    public async create(data: any): Promise<Employee> {
        try {
            console.log('data: ', data);
            const result = await Employee.create(data);
            if (!result) {
                return null;
            }
            return result;
        } catch (error:Error | any) {
            return error.message;
        }
    }
    public async update(id: number, data: any): Promise<Employee> {
        try {
            
        } catch (error:Error | any) {
            return error;
        }
    }
    public async delete(id: number): Promise<number | any> {
        try {
            const employee = await Employee.findByPk(id);
            if(!employee) {
                return false;
            }

            return await employee.destroy();
        } catch (error:Error | any) {
            return error;
        }
    }
    public async employeeTable(
        search: string,
        limit: number,
        offset: number,
        sortBy: string,
        sortOrder: string
    ): Promise<{ totalRecords: number; filteredRecords: number; employees: any[] }> {
        try {
            const order: [string, string][] = sortBy ? [[sortBy, sortOrder || 'ASC']] : [['id', 'ASC']];
            const whereClause = search
                ? {
                    [Op.or]: [
                        { first_name: { [Op.like]: `%${search}%` } },
                        { last_name: { [Op.like]: `%${search}%` } },
                        { email: { [Op.like]: `%${search}%` } },
                        { phone_no: { [Op.like]: `%${search}%` } },
                        { gender: { [Op.like]: `%${search}%` } },
                        // Search within related models
                        {
                            [Op.or]: [
                                { '$department.name$': { [Op.like]: `%${search}%` } },
                                { '$designation.name$': { [Op.like]: `%${search}%` } },
                                { '$company.company$': { [Op.like]: `%${search}%` } }
                            ]
                        }
                    ]
                }
                : {};

            const totalRecords = await Employee.count({
                include: [
                    {
                        model: Department,
                        as: 'department',
                        attributes: ['id', 'name'], // Select only id and name
                    },
                    {
                        model: Designation,
                        as: 'designation',
                        attributes: ['id', 'name'], // Select only id and name
                    },
                    {
                        model: Company,
                        as: 'company',
                        attributes: ['id', 'company'], // Select only id and name
                    }
                ]
            });

            const filteredRecords = await Employee.count({
                where: whereClause,
                include: [
                    {
                        model: Department,
                        as: 'department',
                        attributes: ['id', 'name'], // Select only id and name
                    },
                    {
                        model: Designation,
                        as: 'designation',
                        attributes: ['id', 'name'], // Select only id and name
                    },
                    {
                        model: Company,
                        as: 'company',
                        attributes: ['id', 'company'], // Select only id and name
                    }
                ]
            });
    
            const employees = await Employee.findAll({
                where: whereClause,
                order,
                limit,
                offset,
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] },
                include: [
                    {
                        model: Department,
                        as: 'department',
                        attributes: ['id', 'name'], // Select only id and name
                    },
                    {
                        model: Designation,
                        as: 'designation',
                        attributes: ['id', 'name'], // Select only id and name
                    },
                    {
                        model: Company,
                        as: 'company',
                        attributes: ['id', 'company'], // Select only id and name
                    }
                ]
            });

            return {
                totalRecords,
                filteredRecords,
                employees
            };
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }
}