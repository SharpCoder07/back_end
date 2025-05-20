
import { BaseService } from './base.service';
import { log } from '../config/logger.config';
import { CustomerProductRepository } from '../repositories/customer.product.respository';
import CustomerProduct from '../models/customer.product';

export class CustomerProductService {
    private customerProductRepository: CustomerProductRepository
    constructor() {
        this.customerProductRepository = new CustomerProductRepository();
    };
    public async getAll(params: any): Promise<any> {
        try {
            return await this.customerProductRepository.getAll(params);
        } catch (error: any) {
            log.error("Error in SubscriptionTicketService getAll method", error);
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
            log.error("Error in SubscriptionTicketService getListByField method", error);
            throw new Error(error.message);
        }
    }
}