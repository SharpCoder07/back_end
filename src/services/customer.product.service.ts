
import { BaseService } from './base.service';
import { log } from '../config/logger.config';
import { CustomerProductRepository } from '../repositories/customer.product.respository';
import CustomerProduct from '../models/customer.product';
import { SystemLogsService } from './system.logs.services';
import { ACTION } from '../utils/enum.data';

export class CustomerProductService {
    private customerProductRepository: CustomerProductRepository
    private module = 'customer_product';
    private systemLogsService: SystemLogsService;
    constructor() {
        this.customerProductRepository = new CustomerProductRepository();
        this.systemLogsService = new SystemLogsService();
    };
    public async getAll(params: any): Promise<any> {
        try {
            return await this.customerProductRepository.getAll(params);
        } catch (error: any) {
            log.error("Error in CustomerProductService getAll method", error);
            log.error("Error in Customer Product Service getAll method", error);
            throw new Error(error.message);

        }
    }

    public getListByField = async (field: string, nameField: string) => {
        try {
            const model = CustomerProduct;
            const result = await BaseService.getListByField(model, field, nameField);
            if (!result) {
                return false;
            }
            return result;
        } catch (error: any) {
            log.error("Error in CustomerProductService getListByField method", error);
            throw new Error(error.message);
        }
    }
    public async delete(id: string, data:any): Promise<any> {
        try {
            const result = await this.customerProductRepository.delete(id);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.DELETE,
                    data: data || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Customer product deleted successfully.'
                }
                await this.systemLogsService.create(logData);
            }
            return result;
        } catch (error: any) {
            log.error("Error in CustomerProductService delete method", error);
            throw new Error(error.message);
        }
    }

    public changeStage = async (id: number, field: string,  data: any) => {
        try {
            const result = await this.customerProductRepository.changeStage(id, field, data);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.STAGE_CHANGE,
                    data: "Customer product id: " + id + field + + data.stage || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Customer product stage changed to ' + data.stage
                }
                await this.systemLogsService.create(logData);
                }
            return result;
        } catch (error: any) {
            log.error("Error in CustomerProductService changeStage method", error);
            throw new Error(error.message);
        }
    }
}