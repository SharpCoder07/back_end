import { log } from "../config/logger.config";
import Customer from "../models/customer";
import { CustomerRepository } from "../repositories/customer.repository";
import { ACTION, customerStatus } from "../utils/enum.data";
import { AddressService } from "./address.service";
import { BaseService } from "./base.service";
import { CustomerProductService } from './customer.product.service';
import { LeadService } from "./lead.service";
import { EntityTagService } from "./entity.tag.service";
import { CountService } from "./count.service";
import { ChartService } from "./chart.service";
import { SystemLogsService } from "./system.logs.services";
const addressService = new AddressService();
const entityTagService = new EntityTagService();

export class CustomerService {
    public customerRepository: CustomerRepository;
    public logsService: SystemLogsService;
    public module = "customer";
    public addressModule = "billing_address";
    public customerProductService: CustomerProductService;
    public leadService: LeadService;
    public countService: CountService;
    public chartService: ChartService;

    constructor() {
        this.customerRepository = new CustomerRepository();
        this.logsService = new SystemLogsService();
        this.customerProductService = new CustomerProductService();
        this.leadService = new LeadService();
        this.countService = new CountService(Customer);
        this.chartService = new ChartService(Customer);
    }

    public index(params: any, products = false) {
        try {
            if (products) {
                return this.customerProductService.getAll(params);
            }
            return this.customerRepository.findAll(params as any);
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
            const { user, ipAddress, userAgent, tags = [] } = data;

            // Step 1: Create customer
            const customer = await this.customerRepository.create(data);
            if (!customer) throw new Error("Customer not created");

            // Step 2: Create billing address
            const billingAddress = await addressService.create('billing', {
                address: customer.address || '',
                city: customer.city || '',
                state: customer.state || '',
                country: customer.country || '',
                zipcode: customer.zipcode || '',
                customer_id: customer.id,
                gst_no: customer.gst_no || ''
            });
            if (!billingAddress) throw new Error("Billing address not created");

            // Step 3: Log actions
            await this.logsService.create({
                actioned_by: user?.id,
                type: this.addressModule,
                type_id: billingAddress.id,
                action: ACTION.CREATE,
                data: billingAddress,
                ip_address: ipAddress,
                user_agent: userAgent,
                message: 'Billing address created successfully',
            });

            await this.logsService.create({
                actioned_by: user?.id,
                type: this.module,
                type_id: customer.id,
                action: ACTION.CREATE,
                data,
                ip_address: ipAddress,
                user_agent: userAgent,
                message: 'Customer created successfully',
            });

            // Step 4: Remove old tags if any
            await entityTagService.deleteByEntityId(customer.id, this.module, data);

            // Step 5: Create tags if provided
            if (data?.tags && Array.isArray(data?.tags) && data?.tags?.length > 0) {
                const tagData = tags.map((tagId: number) => ({
                    entity_type: this.module,
                    entity_id: customer.id,
                    tag_id: tagId
                }));
                tagData.ipAddress = data.ipAddress;
                tagData.userAgent = data.userAgent;
                tagData.user = data.user;
                await entityTagService.bulkCreate(tagData);
            }

            return customer;

        } catch (error: any) {
            log.error("Error in CustomerService create method", error);
            throw new Error(error?.message || "Customer creation failed");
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

            //Step 5: Delete entity tags if exist
            await entityTagService.deleteByEntityId(id, this.module, data);

            // Step 5: Handle tags if provided
            if (data?.tags && Array.isArray(data.tags) && data.tags.length > 0) {
                const tagData = data.tags.map((tagId: number) => ({
                    entity_type: this.module,
                    entity_id: id,
                    tag_id: tagId,
                }));
                tagData.ipAddress = data.ipAddress;
                tagData.userAgent = data.userAgent;
                tagData.user = data.user;
                await entityTagService.bulkCreate(tagData);
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in CustomerService update method", error);
            throw new Error(error.message);
        }
    }
    public async delete(id: number, data: any) {
        try {
            const result = await this.customerRepository.delete(id);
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
                await this.logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in CustomerService delete method", error);
            throw new Error(error.message);
        }
    }

    public async customerList(search: string) {
        try {
            return await this.customerRepository.list(search);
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
                for (const item of result) {
                    const { id, customer_id } = item;
                    const logData = {
                        actioned_by: data.user.id,
                        type: 'customer_product',
                        type_id: id,
                        parent_id: customer_id,
                        parent_type: "customer",
                        action: ACTION.CREATE,
                        data: item, // logging each created product
                        ip_address: data.ipAddress,
                        user_agent: data.userAgent,
                        message: 'Product created successfully'
                    };

                    await this.logsService.create(logData);
                }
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
                const { id, customer_id } = result;
                const logData = {
                    actioned_by: data.user.id,
                    type: 'customer_product',
                    type_id: id,
                    parent_id: customer_id,
                    parent_type: "customer",
                    action: ACTION.UPDATE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Product updated successfully'
                }
                await this.logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in CustomerService updateProduct method", error);
            throw new Error(error.message);
        }
    }

    public async listCustomerProduct(id: number) {
        try {
            return await this.customerRepository.listCustomerProduct(id);
        } catch (error: Error | any) {
            log.error("Error in CustomerService listProduct method", error);
            throw new Error(error.message);
        }
    }

    public async fetchValidCustomerProducts(id: number) {
        try {
            return await this.customerRepository.fetchValidCustomerProducts(id);
        } catch (error: Error | any) {
            log.error("Error in CustomerService listValidProduct method", error);
            throw new Error(error.message);
        }
    }

    public getListByField = async (searchTerm: string, field: string) => {
        try {
            let model: any = Customer
            return await BaseService.getListByField(model, searchTerm, field);
        } catch (error: Error | any) {
            log.error("Error in CustomerService getListByField method", error);
            throw new Error(error.message);
        }
    }

    public latestPlan = async (id: number) => {
        try {
            return await this.customerRepository.latestPlan(id);
        } catch (error: Error | any) {
            log.error("Error in CustomerService latestPlan method", error);
            throw new Error(error.message);
        }
    }

    public import = async (file: Express.Multer.File, data: any) => {
        try {
            const results = await this.customerRepository.import(file, data);
            if (!results) {
                throw new Error("File not imported");
            } else {
                for (const result of results) {
                    const { id, customer_id } = result.dataValues;
                    const logData = {
                        actioned_by: data.user.id,
                        type: this.module,
                        type_id: id,
                        parent_id: customer_id,
                        parent_type: "customer",
                        action: ACTION.UPLOAD,
                        data: result || {},
                        ip_address: data.ipAddress,
                        user_agent: data.userAgent,
                        message: 'Customer imported successfully'
                    }
                    await this.logsService.create(logData);
                }
            }
            return results;

        } catch (error: Error | any) {
            log.error("Error in CustomerService import method", error);
            throw new Error(error.message);
        }
    }

    public sendEmail = async (id: number, data: any) => {
        try {
            const result = await this.customerRepository.sendEmail(id, data);
            if (!result) {
                throw new Error("Email not sent");
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    parent_id: result?.customer_id,
                    parent_type: "customer",
                    action: ACTION.SEND_EMAIL,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Email sent successfully'
                }
                await this.logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in CustomerService sendEmail method", error);
            throw new Error(error.message);
        }
    }

    public changeStatus = async (id: number, data: any) => {
        try {
            const result = await this.customerRepository.changeStatus(id, data);
            if (!result) {
                throw new Error("Customer not found");
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.CHANGE_STATUS,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Customer status changed successfully'
                }
                await this.logsService.create(logData);
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in CustomerService changeStatus method", error);
            throw new Error(error.message);
        }
    }

    public getCustomerLeads = async (params: any) => {
        try {
            return await this.leadService.findAll(params);
        } catch (error: Error | any) {
            log.error("Error in CustomerService getCustomerLeads method", error);
            throw new Error(error.message);
        }
    }

    public counts = async (params: any) => {
        try {
            const statusList = customerStatus;
            const chartData = await this.chartService.generateChartData({ userId: params.userId, filter: params.filter, statusList });
            const pieChart = await this.chartService.generatePieChartData({ userId: params.userId, filter: params.filter, statusList });
            const countData =  await this.countService.getCounts({  ...params, statusList });
            return { ...countData, pieChart, monthChart: chartData };
        } catch (error: Error | any) {
            log.error("Error in CustomerService counts method", error);
            throw error;
        }
    }
}