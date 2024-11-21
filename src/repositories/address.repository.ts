import { BaseRepository } from "./base/base.repository";
import { Model, ModelStatic, WhereOptions } from 'sequelize';
import { log } from "../config/logger.config";
import BillingAddress from "../models/billing.address";
import ShippingAddress from "../models/shipping.address";
import Customer from "../models/customer";

export class AddressRepository<T extends Model> extends BaseRepository<T> {
    constructor(private readonly model: ModelStatic<T>) {
        super();
    }

    public async showByCompanyId(customerId: number): Promise<T[] | null> {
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

    public async bulkCreate(data: T[]): Promise<T[]> {
        try {
            const result = await this.model.bulkCreate(data as any);
            return result;
        } catch (error: any) {
            throw new Error(error.message);
        }
    }
    public async update(data: any): Promise<BillingAddress | ShippingAddress | any> {
        try {
            for (const item of data) {
                const id = item.id;
                const [affectedRows] = await this.model.update(item, { where: { id: id } });

                if (affectedRows === 0) {
                    return false;
                }
            }
            return true;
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
}