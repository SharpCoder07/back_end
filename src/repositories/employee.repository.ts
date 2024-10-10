import { BaseRepository } from "./base/base.repository";
import { Employee } from '../models/employee';
import { Op } from 'sequelize';
import Designation from '../models/designation';
import Department from '../models/department';
import Company from '../models/company';
import { applyFilters } from "../utils/filters.helper";
import { log } from "../config/logger.config";
export class EmployeeRepository extends BaseRepository<Employee> {
    public async show(id: number): Promise<Employee | any> {
        try {
            const result = await Employee.findByPk(id, {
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
                    }
                ]
            });

            if (!result) {
                return false;
            }
            return result;
        } catch (error: Error | any) {
            log.error('Fetch Employee Error:', error);
            throw new Error(error.message);
        }
    }
    public async create(data: any): Promise<Employee | any> {
        try {
            const result = await Employee.create(data);
            if (!result) {
                return null;
            }
            return result;
        } catch (error: Error | any) {
            log.error('Create Employee Error:', error);
            throw new Error(error.message);
        }
    }
    public async update(id: number, data: any): Promise<Employee | any> {
        try {
            const employee = await Employee.findByPk(id);
            if (!employee) {
                return false;
            }
            const result = await Employee.update(data, { where: { id: id } });
            if (!result) {
                return false;
            }
            return employee;

        } catch (error: Error | any) {
            log.error('Update Employee Error:', error);
            throw new Error(error.message);
        }
    }
    public async delete(id: number): Promise<number | any> {
        try {
            const employee = await Employee.destroy({ where: { id: id } });
            if (!employee) {
                return false;
            }
            return employee;
        } catch (error: Error | any) {
            log.error('Delete Employee Error:', error);
            throw new Error(error.message);
        }
    }
    public async employeeTable(
        search: string,
        limit: number,
        offset: number,
        sortBy: string,
        sortOrder: string,
        filters: any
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

            if (filters) {
                // Apply filters
                const allowedFilters = ['first_name', 'last_name', 'gender', 'department', 'designation'];
                applyFilters(filters, whereClause, allowedFilters);
            }
            const totalRecords = await Employee.count();

            const filteredRecords = await Employee.count({
                where: whereClause,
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

            return {
                totalRecords,
                filteredRecords,
                employees
            };
        } catch (error: Error | any) {
            log.error('Fetch Employee Error:', error);
            throw new Error(error.message);
        }
    }
}