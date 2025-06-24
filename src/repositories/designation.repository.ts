import Designation from "../models/designation";
import { BaseRepository } from "./base/base.repository";
import { Op } from "sequelize";
import { applyFilters } from "../utils/filters.helper";
import { log } from "../config/logger.config";
import Department from "../models/department";
import User from "../models/user";

export class DesignationRepository extends BaseRepository<Designation> {
    public async index(): Promise<Designation[]> {
        try {
            const result = await Designation.findAll();
            return result;
        } catch (error: Error | any) {
            log.error('Fetch Designation Error:', error);
            throw new Error(error.message);
        }
    }

    public async show(id: number): Promise<Designation | any> {
        try {
            const result = await Designation.findByPk(id, {
                include: [
                    {
                        model: Department,
                        as: 'department',
                        attributes: ['id', 'name'],
                    }
                ]
            }); return result;
        } catch (error: Error | any) {
            log.error('Fetch Designation Error:', error);
            throw new Error(error.message);
        }
    }

    public async create(data: any): Promise<Designation | any> {
        try {
            if (data.department_id) {
                const isExist = await Designation.findOne({ where: { name: data.name, department_id: data.department_id } });
                if (isExist) {
                    throw new Error('Designation with this department already exist');
                }
            }
            const result = await Designation.create(data);
            if (!result) {
                return false;
            }
            return result;
        } catch (error: Error | any) {
            log.error('Create Designation Error:', error);
            throw new Error(error.message);
        }
    }

    public async update(id: number, data: any): Promise<Designation | any> {
        try {
            const result = await Designation.findByPk(id);
            if (!result) {
                return false;
            }
            return await Designation.update(data, { where: { id: id } });

        } catch (error: Error | any) {
            log.error('Update Designation Error:', error);
            throw new Error(error.message);
        }
    }

    public async delete(id: number): Promise<Designation | any> {
        try {
            const result = await Designation.findByPk(id);
            if (!result) {
                return false;
            }
            const assignedUsers = await User.findAll({
                where: { department_id: id },
            });

            if (assignedUsers.length > 0) {
                throw new Error("Cannot delete department because it is assigned to users.");
            }
            return await Designation.destroy({ where: { id: id } });
        } catch (error: Error | any) {
            log.error('Delete Designation Error:', error);
            throw new Error(error.message);
        }
    }
    public async designationTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any): Promise<{ totalRecords: number; filteredRecords: number; designation: any[]; }> {
        try {
            const order: [string, string][] = sortBy ? [[sortBy, sortOrder || 'ASC']] : [['id', 'ASC']];
            const whereClause = search
                ? {
                    [Op.or]: [
                        { name: { [Op.like]: `%${search}%` } },
                        { description: { [Op.like]: `%${search}%` } }
                    ],
                }
                : {};
            if (filters) {
                const allowedFilters = ['name', 'description', 'status'];
                applyFilters(filters, whereClause, allowedFilters);
            }
            const totalRecords = await Designation.count();

            const filteredRecords = await Designation.count({ where: whereClause, include: { model: Department, as: 'department', attributes: ['id', 'name'] } });

            const designation = await Designation.findAll({
                where: whereClause,
                order,
                limit,
                offset,
                include: [
                    {
                        model: Department,
                        as: 'department',
                        attributes: ['id', 'name'],
                    },
                ]
            });

            return {
                totalRecords,
                filteredRecords,
                designation,
            } as any;
        } catch (error: Error | any) {
            log.error('Fetch Designation Error:', error);
            throw new Error(error.message);
        }
    }

    public async designationList(id: number, search: string): Promise<Designation[]> {
        try {
            const whereClause: any = {};
            if (id) {
                whereClause['department_id'] = id
            }
            if (search) {
                whereClause['name'] = { [Op.like]: `%${search}%` };
            }
            const result = await Designation.findAll({
                attributes: ['id', 'name'],
                where: whereClause
            });
            return result;
        } catch (error: Error | any) {
            log.error('Fetch Designation Error:', error);
            throw new Error(error.message);
        }
    }
}