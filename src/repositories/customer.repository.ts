import Customer from "../models/customer";
import { BaseRepository } from "./base/base.repository";

export class CustomerRepository extends BaseRepository<Customer> {
    public async findAll( search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any): Promise<Customer[]> {
        try {
            return await Customer.findAll({ order: [["id", "DESC"]] });
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async show(id: number): Promise<Customer | any> {
        try {
           const customer = await Customer.findByPk(id);
           if (!customer) {
            return false;
           }
           return customer;
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async create(data: any): Promise<Customer | any> {
        try {
           const customer = await Customer.create(data);
           if (!customer) {
            return false;
           }
           return customer;
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async update(id: number, data: any): Promise<Customer | any> {
        try {
            const customer = await Customer.findByPk(id);
           if (!customer) {
            return false;
           }
            return await Customer.update(data, { where: { id } });
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async delete(id: number): Promise<Customer | any> {
        try {
            const customer = await Customer.findByPk(id);
           if (!customer) {
            return false;
           }
            return await Customer.destroy({ where: { id } });
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async uploadFile(path: string, data: any): Promise<Customer | any> {
        try {
            return await Customer.create(data);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async list(): Promise<Customer | any> {
        try {
            return await Customer.findAll({ order: [["id", "DESC"]], attributes: ["id", "company"] });
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
}