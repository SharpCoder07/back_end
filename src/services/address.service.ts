import { AddressRepository } from "../repositories/address.repository";
import BillingAddress from "../models/billing.address";
import ShippingAddress from "../models/shipping.address";

export class AddressService {
    private billingRepository = new AddressRepository(BillingAddress);
    private shippingRepository = new AddressRepository(ShippingAddress);

    public async show(type: 'billing' | 'shipping', id: number) {
        try {
            if (type === 'billing') {
                return await this.billingRepository.get(id);
            } else if (type === 'shipping') {
                return await this.shippingRepository.get(id);
            } else {
                throw new Error(`Invalid address type: ${type}`);
            }
        } catch (error: Error | any) {
            throw new Error(`Error fetching ${type} address : ${error.message}`);
        }
    }
    
    public async getByCompanyId(type: 'billing' | 'shipping', companyId: number) {
        try {
            if (type === 'billing') {
                return await this.billingRepository.getByCompanyId(companyId);
            } else if (type === 'shipping') {
                return await this.shippingRepository.getByCompanyId(companyId);
            } else {
                throw new Error(`Invalid address type: ${type}`);
            }
        } catch (error: Error | any) {
            throw new Error(`Error fetching ${type} address for company ID ${companyId}: ${error.message}`);
        }
    }

    public async create(type: 'billing' | 'shipping', data: any) {
        try {
            if (type === 'billing') {
                return await this.billingRepository.create(data);
            } else if (type === 'shipping') {
                return await this.shippingRepository.create(data);
            }
        } catch (error: Error | any) {
            throw new Error(`Error creating ${type} address: ${error.message}`);
        }
    }

    public async update(type: 'billing' | 'shipping', data: any) {
        try {
            if (type === 'billing') {
                return await this.billingRepository.update(data.id, data);
            } else if (type === 'shipping') {
                return await this.shippingRepository.update(data.id, data);
            }
        } catch (error: Error | any) {
            throw new Error(`Error updating ${type} address: ${error.message}`);
        }
    }

    public async delete(type: 'billing' | 'shipping', id: number | any) {
        try {
            if (type === 'billing') {
                return await this.billingRepository.delete(id);
            } else if (type === 'shipping') {
                return await this.shippingRepository.delete(id);
            }
        } catch (error: Error | any) {
            throw new Error(`Error deleting ${type} address: ${error.message}`);
        }
    }

    public addressByCustomerId = async (type: 'billing' | 'shipping', customerId: number) => {
        try {
            if (type === 'billing') {
                return await this.billingRepository.getByCustomerId(customerId);
            } else if (type === 'shipping') {
                return await this.shippingRepository.getByCustomerId(customerId);
            }
        } catch (error: Error | any) {
            throw new Error(`Error fetching billing address for customer ID ${customerId}: ${error.message}`);
        }
    }
}
