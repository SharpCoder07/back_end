import { BillingAddress } from "../models/billing.address";
import { BaseRepository } from "./base/base.repository";
import { Model, ModelStatic } from 'sequelize';

export class AddressRepository<T extends Model> extends BaseRepository<T> {
    protected model: ModelStatic<Model<T, T>>;

    constructor(model: ModelStatic<Model<T, T>>) {
        super();
        this.model = model;
    }

    public async show(id: number): Promise<T | null> {
        try {
            return await this.model.findByPk(id) as T | null;
        } catch (error) {
            throw new Error(`Error fetching record with id ${id}: ${error.message}`);
        }
    }

    public async create(data: Partial<T>): Promise<T> {
        try {
            const createdRecord = await this.model.create(data as any);
            return createdRecord as T;
        } catch (error) {
            throw new Error(`Error creating record: ${error.message}`);
        }
    }

    public async update(id: number, data: Partial<T>): Promise<T | null> {
        try {
            const address = await this.model.findByPk(id);
            if (!address) {
                throw new Error("Record not found");
            }
            return await address.update(data as any) as T | null;
        } catch (error) {
            throw new Error(`Error updating record with id ${id}: ${error.message}`);
        }
    }

    public async delete(id: number): Promise<T | null> {
        try {
            const address = await this.model.findByPk(id);
            if (!address) {
                throw new Error("Record not found");
            }
            await address.destroy();
            return address as T | null;
        } catch (error) {
            throw new Error(`Error deleting record with id ${id}: ${error.message}`);
        }
    }
}
