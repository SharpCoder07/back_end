import { BaseRepository } from "./base/base.repository";
import { Model, ModelStatic, UpdateOptions, WhereOptions } from 'sequelize';
import { log } from "../config/logger.config";
import BillingAddress from "../models/billing.address";
import ShippingAddress from "../models/shipping.address";
import Customer from "../models/customer";

export class AddressRepository<T extends Model> extends BaseRepository<T> {
    constructor(private readonly model: ModelStatic<T>) {
        super();
    }

    public async getByCompanyId(customerId: number): Promise<T[] | null> {
        try {
            const whereOptions: WhereOptions = {
                customer_id: customerId
            };
            const result = await this.model.findAll({
                where: whereOptions,
                include: [
                    {
                        model: Customer,
                        as: 'customer',
                        attributes: ['id', 'company'],
                    },
                ],
                attributes: {
                    exclude: ['customer_id', 'createdAt', 'updatedAt', 'status']
                }
            });
            return result;
        } catch (error: Error | any) {
            log.error("Error in fetching address", error);
            throw new Error(`${error.message}`);
        }
    }

    public async get(id: number): Promise<T[] | null> {
        try {
            const whereOptions: WhereOptions = {
                id: id
            };
            const result = await this.model.findAll({
                where: whereOptions,
                include: [
                    {
                        model: Customer,
                        as: 'customer',
                        attributes: ['id', 'company'],
                    },
                ],
                attributes: {
                    exclude: ['customer_id', 'createdAt', 'updatedAt', 'status']
                }
            });
            return result;
        } catch (error: Error | any) {
            log.error("Error in fetching address", error);
            throw new Error(`${error.message}`);
        }
    }
    public async create(data: any): Promise<BillingAddress | ShippingAddress | any> {
        try {
            return await this.model.create(data);
        } catch (error: any) {
            log.error("Error in creating address", error);
            throw new Error(error.message);
        }
    }

    public async update(id: number | string, data: any): Promise<BillingAddress | ShippingAddress | any> {
        try {
            const [rowsUpdated] = await this.model.update(data, { where: { id } } as UpdateOptions);
            if (rowsUpdated === 0) {
                throw new Error('No records updated. Either the record does not exist or the data is identical to the existing record.');
            }
            return rowsUpdated;
        } catch (error: any) {
            log.error("Error in updating address", error);
            throw new Error(error.message);
        }
    }
    public async delete(id: number): Promise<number | any> {
        try {
            const whereOptions: WhereOptions = {
                id: id
            };
            const address = await this.model.destroy({ where: whereOptions });
            return address ? address : false;
        } catch (error: any) {
            log.error("Error in deleting address", error);
            throw new Error(error.message);
        }
    }

    public async getByCustomerId(id: number): Promise<BillingAddress | ShippingAddress | any> {
        try {
            const whereOptions: WhereOptions = {
                customer_id: id
            };
            const result = await this.model.findOne({ where: whereOptions });
            return result;
        } catch (error: any) {
            log.error("Error in fetching address by customer id", error);
            throw new Error(error.message);
        }
    }
}