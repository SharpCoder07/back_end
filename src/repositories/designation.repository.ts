import { Designation } from "../models/designation";
import { BaseRepository } from "./base/base.repository";
import { Op } from "sequelize";
import { Company } from "../models/company";
import { Exclude } from "class-transformer";

export class DesignationRepository extends BaseRepository<Designation> {
    public async index(): Promise<Designation[]> {
       try {
        const result = await Designation.findAll();
        return result;
       } catch (error: Error | any) {
        throw new Error(`${error.message}`);
       }
    }

    public async show(id: number): Promise<Designation> {
        try {
            const result = await Designation.findByPk(id, {
                include: [{ model: Company, as: 'company', attributes: ['id', 'company'] }],
                attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] }
            });
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async create(data: any): Promise<Designation> {
        try {
            const result = await Designation.create(data);
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async update(data: any): Promise<Designation | any> {
        try {
            const result = await Designation.update(data, { where: { id: data.id } });
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async delete(id: number): Promise<Designation | any> {
        try {
            const result = await Designation.destroy({ where: { id: id } });
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }
    public async designationTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string): Promise<{ totalRecords: number; filteredRecords: number; designation: any[]; }> {
        try {
            const order: [string, string][] = sortBy ? [[sortBy, sortOrder || 'ASC']] : [['id', 'ASC']];
            const whereClause = search
                ? {
                    [Op.or]: [
                        { name: { [Op.like]: `%${search}%` } },
                    ],
                }
                : {};
                const totalRecords = await Designation.count();

                const filteredRecords = await Designation.count({ where: whereClause });
    
                const designation = await Designation.findAll({
                    where: whereClause,
                    order,
                    limit,
                    offset,
                    attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] },
                    include: [{ model: Company, as: 'company', attributes: ['id', 'company'] }],
                });
    
                return {
                    totalRecords,
                    filteredRecords,
                    designation,
                } as any;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async designationList(company_id: number): Promise<Designation[]> {
        try {
            const result = await Designation.findAll({
                where: { company_id: company_id },
                attributes: ['id', 'name']
            });
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }
}