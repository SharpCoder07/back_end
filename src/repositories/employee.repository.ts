import { BaseRepository } from "./base/base.repository";
import { Employee } from '../models/employee';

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
    public async uploadImage(filePath:string): Promise<number| any> {
        try {
        
        } catch (error:Error | any ) {
            return error;
        }
    }
    
}