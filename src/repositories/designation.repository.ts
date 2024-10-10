import { Designation } from "../models/designation";
import { BaseRepository } from "./base/base.repository";
import { Op } from "sequelize";
import { applyFilters } from "../utils/filters.helper";
import { log } from "../config/logger.config";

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
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] }
            });
            return result;
        } catch (error: Error | any) {
            log.error('Fetch Designation Error:', error);
            throw new Error(error.message);
        }
    }

    public async create(data: any): Promise<Designation> {
        try {
            const result = await Designation.create(data);
            return result;
        } catch (error: Error | any) {
            log.error('Create Designation Error:', error);
            throw new Error(error.message);
        }
    }

    public async update(id: number | any, data: Partial<Designation>): Promise<Designation | any> {
        try {
            // Destructure to remove the `id` field from the data
            const { id: _, ...updateData } = data;

            await Designation.update(updateData, { where: { id }, returning: false });

            const designation = await Designation.findByPk(id);
            return designation;
        } catch (error: Error | any) {
            log.error('Update Designation Error:', error);
            throw new Error(error.message);
        }
    }

    public async delete(id: number): Promise<Designation | any> {
        try {
            const result = await Designation.destroy({ where: { id: id } });
            return result;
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

            const filteredRecords = await Designation.count({ where: whereClause });

            const designation = await Designation.findAll({
                where: whereClause,
                order,
                limit,
                offset,
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] },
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

    public async designationList(): Promise<Designation[]> {
        try {
            const result = await Designation.findAll({
                attributes: ['id', 'name']
            });
            return result;
        } catch (error: Error | any) {
            log.error('Fetch Designation Error:', error);
            throw new Error(error.message);
        }
    }
}