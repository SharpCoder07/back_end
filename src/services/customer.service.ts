import { CustomerRepository } from "../repositories/customer.repository";
import { SystemLogsService } from "./system.logs.services";
import { ACTION } from "../utils/enum.data";
import { log } from "../config/logger.config";
import Customer from "../models/customer";
import { BaseService } from "./base.service";

const logsService = new SystemLogsService();

export class CustomerService {
    public customerRepository: CustomerRepository;
    public logsService: SystemLogsService;
    public module = "customer";
    constructor() {
        this.customerRepository = new CustomerRepository();
        this.logsService = new SystemLogsService();
    }

    public index(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) {
        try {
            return this.customerRepository.findAll(search, limit, offset, sortBy, sortOrder, filters);
        } catch (error: Error | any) {
            log.error("Error in CustomerService index method", error);
            throw new Error(error.message);
        }
    }
    public show(id: number) {
        try {
            return this.customerRepository.show(id);
        } catch (error: Error | any) {
            log.error("Error in CustomerService show method", error);
            throw new Error(error.message);
        }
    }
    public async create(data: any) {
        try {
            const result = await this.customerRepository.create(data);
            if (!result) {
                throw new Error("Customer not created");
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: result!.id,
                    action: ACTION.CREATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Customer created successfully'
                }
                await this.logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in CustomerService create method", error);
            throw new Error(error.message);
        }
    }
    public async update(id: number, data: any) {
        try {
            const result = await this.customerRepository.update(id, data);
            if (!result) {
               throw new Error("Customer not found");
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.UPDATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Customer updated successfully'
                }
                await this.logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in CustomerService update method", error);
            throw new Error(error.message);
        }
    }
    public async delete(id: number, data:any) {
        try {
            const result =  await this.customerRepository.delete(id);
            if (!result) {
               throw new Error("Customer not found");
            } else {
                const logData = {
                    actioned_by: data.user.id || "",
                    type: this.module,
                    type_id: id,
                    action: ACTION.DELETE,
                    data: result || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Customer deleted successfully'
                }
                await logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in CustomerService delete method", error);
            throw new Error(error.message);
        }
    }

    public async uploadFile(path: string) {
        try {
            const result = await this.customerRepository.uploadFile(path);
            if (!result) {
                throw new Error("File not uploaded");
            } else {
                const logData = {
                    actioned_by: 1,
                    type: this.module,
                    type_id: 0,
                    action: ACTION.UPLOAD,
                    data: result || {},
                    ip_address: '127.0.0.1',
                    user_agent: 'Chrome',
                    message: 'File uploaded successfully'
                }
                await logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in CustomerService uploadFile method", error);
            throw new Error(error.message);
        }
    }

    public async customerList() {
        try {
            return await this.customerRepository.list();
        } catch (error: Error | any) {
            log.error("Error in CustomerService customerList method", error);
            throw new Error(error.message);
        }
    }

    public async createProducts(data: any) {
        try {
            const result = await this.customerRepository.createProducts(data);
            if (!result) {
                throw new Error("Product not created");
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: data.customer_id,
                    action: ACTION.CREATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Product created successfully'
                }
                await logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in CustomerService createProducts method", error);
            throw new Error(error.message);
        }
    }
    public async showProduct(id: number) {
        try {
            return await this.customerRepository.showProduct(id);
        } catch (error: Error | any) {
            log.error("Error in CustomerService showProduct method", error);
            throw new Error(error.message);
        }
    }

    public async updateProduct(id: number, data: any) {
        try {
            const result = await this.customerRepository.updateProduct(id, data);
            if (!result) {
                throw new Error("Product not found");
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.UPDATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Product updated successfully'
                }
                await logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in CustomerService updateProduct method", error);
            throw new Error(error.message);
        }
    }

    public async listCustomerProduct(id:number) {
        try {
            return await this.customerRepository.listCustomerProduct(id);
        } catch (error: Error | any) {
            log.error("Error in CustomerService listProduct method", error);
            throw new Error(error.message);
        }
    }

    public async fetchValidCustomerProducts(id:number) {
        try {
            return await this.customerRepository.fetchValidCustomerProducts(id);
        } catch (error: Error | any) {
            log.error("Error in CustomerService listValidProduct method", error);
            throw new Error(error.message);
        }
    }

    public getListByField= async(searchTerm: string, field: string) => {
        try {
            const model = Customer
            return await BaseService.getListByField(model, searchTerm, field);
        } catch (error: Error | any) {
            log.error("Error in CustomerService getListByField method", error);
            throw new Error(error.message);
        }
    }
}