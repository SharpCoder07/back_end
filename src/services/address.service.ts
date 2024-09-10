import { AddressRepository } from "../repositories/address.repository";
import { BillingAddress } from "../models/billing.address";
import { ShippingAddress } from "../models/shipping.address"; // Assuming you have a ShippingAddress model

export class AddressService {
    private billingRepository = new AddressRepository(BillingAddress);
    private shippingRepository = new AddressRepository(ShippingAddress);

    public async show(type: 'billing' | 'shipping', id: number) {
        try {
            if (type === 'billing') {
                return await this.billingRepository.showByCompanyId(id);
            } else if (type === 'shipping') {
                return await this.shippingRepository.showByCompanyId(id);
            }
        } catch (error: Error | any) {
            throw new Error(`Error fetching ${type} address: ${error.message}`);
        }
    }

    public async create(type: 'billing' | 'shipping', data: any) {
        try {
            if (type === 'billing') {
                return await this.billingRepository.bulkCreate(data);
            } else if (type === 'shipping') {
                return await this.shippingRepository.bulkCreate(data);
            }
        } catch (error: Error | any) {
            throw new Error(`Error creating ${type} address: ${error.message}`);
        }
    }

    public async update(type: 'billing' | 'shipping', id: number, data: any) {
        try {
            if (type === 'billing') {
                return await this.billingRepository.update(id, data);
            } else if (type === 'shipping') {
                return await this.shippingRepository.update(id, data);
            }
        } catch (error: Error | any) {
            throw new Error(`Error updating ${type} address: ${error.message}`);
        }
    }

    public async delete(type: 'billing' | 'shipping', id: number) {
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
}
