import { AddressRepository } from "../repositories/address.repository";
import { BillingAddress } from "../models/billing.address";
import { Request, Response } from "express";

export class AddressService {

    private billingRepository = new AddressRepository(BillingAddress);

    public async show(type: 'billing' | 'shipping',id: number) {
        try {
            if (type === 'billing') {
                return await this.billingRepository.show(id);
              }
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async create(type: 'billing' | 'shipping', data:any) {
        try {
            if (type === 'billing') {
                return await this.billingRepository.create(data);
            }
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async update(type, id: number, data: any) {
        try {
            if (type === 'billing') {
                return await this.billingRepository.update(id, data);
            }
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async delete(type, id) {
        try {
            if(type === 'billing') {
                return await this.billingRepository.delete(id);
            }
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }
}