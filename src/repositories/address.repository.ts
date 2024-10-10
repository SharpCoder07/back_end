import { BaseRepository } from "./base/base.repository";
import { Model, ModelStatic, WhereOptions, where } from 'sequelize';
import Company from "../models/company";
import { log } from "../config/logger.config";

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
        } catch (error:any) {
            throw new Error(error.message);
        }
    }
    public async update(data: any): Promise<T[] | any> {
        try {
            const id = data.id
            const address = await this.model.update(data, { where: { id } });
            if (!address) {
                return null;
            }
            return address;

        } catch (error:any) {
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

        } catch (error:any) {
            log.error("Error in deleting address", error);
            throw new Error(error.message);
        }
    }
}