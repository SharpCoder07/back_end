import { BaseRepository } from "./base/base.repository";
import { Model, ModelStatic, WhereOptions, Op } from 'sequelize';
import Company from "../models/company";

export class AddressRepository<T extends Model> extends BaseRepository<T> {
    constructor(private readonly model: ModelStatic<T>) {
        super();
    }

    public async showByCompanyId(companyId: number): Promise<T[] | null> {
        try {
            const whereOptions: WhereOptions = {
                company_id: companyId
            };
            const result = await this.model.findAll({
                where: whereOptions,
                include: [
                    {
                        model: Company,
                        as: 'company',
                        attributes: ['id', 'company'],
                    },
                ],
                attributes: {
                    exclude: ['company_id', 'createdAt', 'updatedAt', 'status']
                }
            });
            return result as T[];
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    public async bulkCreate(data: T[]): Promise<T[]> {
        try {
            const result = await this.model.bulkCreate(data as any);
            return result;
        } catch (error) {
            throw new Error(`${error.message}`);
        }
    }

    public async create(data: T): Promise<T> {
        try {
            return await this.model.create(data as any) as T;
        } catch (error) {
            throw new Error(`${error.message}`);
        }
    }
    public async update(id: number, data: Partial<T>): Promise<T | null> {
        try {
            const address = await this.model.findByPk(id);
            if (!address) {
                throw new Error("Record not found");
            }
            return await address.update(data) as T | null;
        } catch (error) {
            throw new Error(`${error.message}`);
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
            throw new Error(`${error.message}`);
        }
    }
}