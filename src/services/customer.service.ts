import { CustomerRepository } from "../repositories/customer.repository";
import  Customer  from "../models/customer";

export class CustomerService {
    constructor(protected customerRepository: CustomerRepository) { }
    public async index(): Promise<Customer[]> {
        try {
            return await this.customerRepository.index();
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }
    public async show(id: number): Promise<Customer> {
        try {
            return await this.customerRepository.show(id);
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }
    public async create(data: any): Promise<Customer> {
        try {
            return await this.customerRepository.create(data);
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }
    public async update(id: number, data: Customer): Promise<Customer> {
        try {
            return await this.customerRepository.update(id, data);
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }
    public async delete(id: number): Promise<Customer> {
        try {
            return await this.customerRepository.delete(id);
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }
}