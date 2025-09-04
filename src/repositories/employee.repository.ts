import { BaseRepository } from "./base/base.repository";
import { Employee } from '../models/employee';
import { Op } from 'sequelize';
import Designation from '../models/designation';
import Department from '../models/department';
import { applyFilters } from "../utils/filters.helper";
import { log } from "../config/logger.config";
import Customer from "../models/customer";
import Sequelize from "sequelize";
import { EmployeeAllowedFields, LIMIT, OFFSET, SORT_BY, SORT_ORDER } from "../utils/enum.data";
export class EmployeeRepository extends BaseRepository<Employee> {
    public async show(id: number): Promise<Employee | any> {
        try {
            const result = await Employee.findByPk(id, {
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
            console.log("Employee", data);
            const result = await Employee.create(data);
            if (!result) {
                return false;
            }
            return this.show(result.id);
        } catch (error: Error | any) {
            log.error('Create Employee Error:', error);
            throw new Error(error.message);
        }
    }
    public async update(id: number, data: any): Promise<Employee | any> {
        try {
            const result = await Employee.findByPk(id);
            if (!result) {
                return false;
            }
            await Employee.update(data, { where: { id: id } });
            return this.show(id);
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
    public async findAll(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any
    ): Promise<{ totalRecords: number; filteredRecords: number; employees: any[] }> {
        try {
            const whereClause = search
                ? {
                    [Op.or]: [
                        { first_name: { [Op.like]: `%${search}%` } },
                        { last_name: { [Op.like]: `%${search}%` } },
                        { email: { [Op.like]: `%${search}%` } },
                        { phone: { [Op.like]: `%${search}%` } },
                        { gender: { [Op.like]: `%${search}%` } },

                    ]
                }
                : {};

            if (filters) {
                applyFilters(filters, whereClause, EmployeeAllowedFields);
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
                        model: Customer,
                        as: 'customer',
                        attributes: ['id', 'company'],
                    }
                ]
            });

            const employees = await Employee.findAll({
                where: whereClause,
                order: [[sortBy || SORT_BY, sortOrder || SORT_ORDER]],
                limit: limit || LIMIT,
                offset: offset || OFFSET,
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

    public list = async (id: number | any) => {
        try {
            return await Employee.findAll({
                where: { customer_id: id }, attributes: ['id',
                    [Sequelize.literal("CONCAT(first_name, ' ', last_name)"), 'name']

                ]
            });
        } catch (error: any) {
            log.error("Error in EmployeeService list method", error);
            throw new Error(error.message);
        }
    }
}