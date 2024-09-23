import { Department } from "../models/department";
import { Op } from "sequelize";
import { BaseRepository } from "./base/base.repository";
import { applyFilters } from "../shared/applyFilters.helper";

export class DepartmentRepository extends BaseRepository<Department> {
    public async index(): Promise<Department[]> {
        try {
            const result = await Department.findAll();
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);

        }
    }

    public async show(id: number): Promise<Department | null> {
        try {
            const result = await Department.findByPk(id, {
                attributes: ['id', 'name', 'description'],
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

    public async update(id : number, departmentUpdateDto: any): Promise<Department | any> {
        try {
             // Destructure to remove the `id` field from the data
             const { id: _, ...updateData } = departmentUpdateDto;

             // Perform the update operation without including the `id` in the update data
             await Department.update(updateData, { where: { id }, returning: false });

             // Find and return the updated department
             const department = await Department.findByPk(id);
             return department;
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

    public async departmentTable(
        search: string,
        limit: number,
        offset: number,
        sortBy: string,
        sortOrder: string,
        filters:any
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
                  if(filters) {
                    const allowedFilters = ['name', 'description', 'status'];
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
              });
      
              return {
                  totalRecords,
                  filteredRecords,
                  department,
              };
          } catch (error) {
              throw new Error(`${error.message}`);
          }
      }
      

    public async departmentList(): Promise<Department[]> {
        try {
            const result = await Department.findAll({
                attributes: ['id', 'name']
            });
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }
}
