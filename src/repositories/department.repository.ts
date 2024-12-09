import Department from "../models/department";
import { Op } from "sequelize";
import { BaseRepository } from "./base/base.repository";
import { applyFilters } from "../utils/filters.helper";
import { log } from "../config/logger.config";
import Designation from "../models/designation";

export class DepartmentRepository extends BaseRepository<Department> {
    public async index(): Promise<Department[]> {
        try {
            const result = await Department.findAll({ include: [Designation] });
            return result;
        } catch (error: Error | any) {
            log.error("Error in fetching departments", error);
            throw new Error(error.message);

        }
    }

    public async show(id: number): Promise<Department | any> {
        try {
            const result = await Department.findByPk(id, {
                attributes: ['id', 'name', 'description'],
                include: [Designation]
            });
            return result;
        } catch (error: Error | any) {
            log.error("Error in fetching department", error);
            throw new Error(error.message);
        }
    }

    public async create(departmentCreateDto: any): Promise<Department> {
        try {
            const result = await Department.create(departmentCreateDto);
            return result;
        } catch (error: Error | any) {
            log.error("Error in creating department", error);
            throw new Error(error.message);
        }
    }

    public async update(id: number | any, departmentUpdateDto: any): Promise<Department | any> {
        try {
            const { id: _, ...updateData } = departmentUpdateDto;

            await Department.update(updateData, { where: { id }, returning: false });

            const department = await Department.findByPk(id, {include: [Designation]});
            return department;
        } catch (error: Error | any) {
            log.error("Error in updating department", error);
            throw new Error(error.message);
        }
    }

    public async delete(id: number): Promise<Department | any> {
        try {
            const result = await Department.destroy({ where: { id: id } });
            return result;
        } catch (error: Error | any) {
            log.error("Error in deleting department", error);
            throw new Error(error.message);
        }
    }

    public async departmentTable(
        search: string,
        limit: number,
        offset: number,
        sortBy: string,
        sortOrder: string,
        filters: any
    ): Promise<{ totalRecords: number; filteredRecords: number; department: any[]; }> {
        try {
            const order: [string, string][] = sortBy ? [[sortBy, sortOrder || 'ASC']] : [['id', 'ASC']];

            const whereClause = search
                ? {
                    [Op.or]: [
                        { name: { [Op.like]: `%${search}%` } },
                        { description: { [Op.like]: `%${search}%` } },
                    ]
                }
                : {};
            if (filters) {
                const allowedFilters = ['name', 'status'];
                applyFilters(filters, whereClause, allowedFilters);
            }

            const totalRecords = await Department.count();

            const filteredRecords = await Department.count({ where: whereClause });

            const department = await Department.findAll({
                where: whereClause,
                order,
                limit,
                offset,
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] },
                include: [Designation]
            });

            return {
                totalRecords,
                filteredRecords,
                department,
            };
        } catch (error:any) {
            log.error("Error in fetching departments", error);
            throw new Error(error.message);
        }
    }


    public async departmentList(): Promise<Department[]> {
        try {
            const result = await Department.findAll({
                attributes: ['id', 'name'],
                include: [{
                    model: Designation,
                    attributes: ['id', 'name'],
                },]
            });
            return result;
        } catch (error: Error | any) {
            log.error("Error in fetching departments", error);
            throw new Error(error.message);
        }
    }
}
