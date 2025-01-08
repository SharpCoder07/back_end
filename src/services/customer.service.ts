import { CustomerRepository } from "../repositories/customer.repository";
import { SystemLogsService } from "./system.logs.services";
import { ACTION } from "../utils/enum.data";

const logsService = new SystemLogsService();

export class CustomerService {
    public customerRepository: CustomerRepository;
    public logsService: SystemLogsService;
    public module = "Customer";
    constructor() {
        this.customerRepository = new CustomerRepository();
        this.logsService = new SystemLogsService();
    }

    public index(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) {
        try {
            return this.customerRepository.findAll(search, limit, offset, sortBy, sortOrder, filters);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
    public show(id: number) {
        try {
            return this.customerRepository.show(id);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
    public create(data: any) {
        try {
            return this.customerRepository.create(data);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
    public update(id: number, data: any) {
        try {
            return this.customerRepository.update(id, data);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
    public delete(id: number) {
        try {
            return this.customerRepository.delete(id);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async uploadFile(path: string) {
        try {
            return await this.customerRepository.uploadFile(path);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async customerList() {
        try {
            return await this.customerRepository.list();
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async createProducts(data: any) {
        try {
            return await this.customerRepository.createProducts(data);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
    public async showProduct(id: number) {
        try {
            return await this.customerRepository.showProduct(id);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async updateProduct(id: number, data: any) {
        try {
            return await this.customerRepository.updateProduct(id, data);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
}