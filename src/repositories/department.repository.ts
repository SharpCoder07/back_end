import { Department } from "../models/department";
import { Op } from "sequelize";
import { BaseRepository } from "./base/base.repository";
import Company from "../models/company";

export class DepartmentRepository extends BaseRepository<Department> {
    public async index(): Promise<Department[]> {
        try {
            const result = await Department.findAll();
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);

        }
    }

    public async show(id: number, companyId?: number): Promise<Department | null> {
        try {
            const whereClause: any = {
                id,
                ...(companyId ? { company_id: companyId } : {})
            };

            const result = await Department.findOne({
                where: whereClause,
                attributes: ['id', 'name', 'description', 'company_id'],
                include: [{ model: Company, as: 'company', attributes: ['id', 'company'] }],
            });

            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async create(departmentCreateDto: any): Promise<Department> {
        try {
            const result = await Department.create(departmentCreateDto);
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async update(departmentUpdateDto: any): Promise<Department | any> {
        try {
            const result = await Department.update(departmentUpdateDto, { where: { id: departmentUpdateDto.id } });
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async delete(id: number): Promise<Department | any> {
        try {
            const result = await Department.destroy({ where: { id: id } });
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async departmentTable(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, companyId?: number): Promise<{ totalRecords: number; filteredRecords: number; department: any[]; }> {
        try {
            const order: [string, string][] = sortBy ? [[sortBy, sortOrder || 'ASC']] : [['id', 'ASC']];

            const whereClause: any = {
                ...(
                    search
                    ? {
                        [Op.or]: [
                            { name: { [Op.like]: `%${search}%` } },
                            { description: { [Op.like]: `%${search}%` } },
                        ]
                    }
                    : {}
                ),
                ...(companyId ? { company_id: companyId } : {}),
            };

            const totalRecords = await Department.count();

            const filteredRecords = await Department.count({ where: whereClause });

            const department = await Department.findAll({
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
                department,
            } as any;
        } catch (error) {
            throw new Error(`${error.message}`);
        }
    }

    public async departmentList(company_id: number): Promise<Department[]> {
        try {
            const result = await Department.findAll({
                where: { company_id: company_id },
                attributes: ['id', 'name']
            });
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }
}
