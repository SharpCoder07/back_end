import { CustomerRepository } from "../repositories/customer.repository";
import { SystemLogsService } from "./system.logs.services";
import { ACTION } from "../utils/enum.data";

const logsService = new SystemLogsService();

export class CustomerService {
    public customerRepository: CustomerRepository;
    public logsService: SystemLogsService;
    public module = "customers";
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
    public async create(data: any) {
        try {
            const result = await this.customerRepository.create(data);
            if (!result) {
                return false;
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
            throw new Error(error.message);
        }
    }
    public async update(id: number, data: any) {
        try {
            const result = await this.customerRepository.update(id, data);
            if (!result) {
                return false;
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
            throw new Error(error.message);
        }
    }
    public async delete(id: number) {
        try {
            return await this.customerRepository.delete(id);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async uploadFile(path: string) {
        try {
            const result = await this.customerRepository.uploadFile(path);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: 1,
                    type: this.module,
                    type_id: 0,
                    action: ACTION.CREATE,
                    data: result || {},
                    ip_address: '127.0.0.1',
                    user_agent: 'Chrome',
                    message: 'File uploaded successfully'
                }
                await logsService.create(logData);
            }
            return result;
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
            const result = await this.customerRepository.createProducts(data);
            if (!result) {
                return false;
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
            const result = await this.customerRepository.updateProduct(id, data);
            if (!result) {
                return false;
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
            throw new Error(error.message);
        }
    }
}