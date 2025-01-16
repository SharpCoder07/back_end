import Product from "../models/product";
import { Support } from "../models/support";
import { BaseRepository } from "./base.repository";
import { log } from "../config/logger.config";
import User from "../models/user";
import Customer from "../models/customer";

export class SupportRepository extends BaseRepository<Support> {
    public async getAll(search:string, limit:number, offset:number, sortBy:string, sortOrder:string): Promise<any> {
        try {
            const supports = await Support.findAll({
                include: [
                    { model: Product, as: 'product', attributes: ['id', 'name'] },
                    { model: User, as: 'assignedTo', attributes: ['id', 'name'] },
                    { model: Customer, as: 'customer', attributes: ['id', 'company'] }
                ],
                limit:limit,
                offset:offset,
            });
            if (!supports) {
                return false;
            }
            return supports;
        } catch (error: any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async show(id: number): Promise<Support | any> {
        try {
            const support = await Support.findByPk(id, {
                include: [
                    { model: Product, as: 'product', attributes: ['id', 'name'] },
                    { model: User, as: 'assignedTo', attributes: ['id', 'name'] }
                ]
            });
            if (!support) {
                return false;
            }
            return support;
        } catch (error: any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async create(data: any): Promise<Support | any> {
        try {
            const assigned_by = data.user?.id;
            data.assigned_by = assigned_by;
            const support = await Support.create(data);
            if (!support) {
                return false;
            }
            return this.show(support.id);
        } catch (error: any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async update(id: number, data: any): Promise<Support | any> {
        try {
            const assigned_by = data.user?.id;
            data.assigned_by = assigned_by;
            const support = await Support.findByPk(id);
            if (!support) {
                return false;
            }
            return await support.update(data);
        } catch (error: any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async destroy(id: number): Promise<Support | any> {
        try {
            const support = await Support.findByPk(id);
            if (!support) {
                return false;
            }
            return await support.destroy();
        } catch (error: any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async fetchByCustomerId(id: number): Promise<Support | any> {
        try {
            const support = await Support.findAll({ where: { customer_id: id },
                order: [['createdAt', 'DESC']],
                include: [
                    { model: Product, as: 'product', attributes: ['id', 'name'] },
                    { model: User, as: 'assignedTo', attributes: ['id', 'name'] },
                ]
             });
            if (!support) {
                return false;
            }
            return support;
        } catch (error: any) {
            log.error(error.message);
            throw new Error(error.message);
        }
    }

    public async changeStatusOrPriority(id: number, data: { [key: string]: string }, field: string): Promise<Support | any> {
            try {
                const updateData = { [field]: data[field] };
                const result = await Support.findByPk(id);
                if (!result) {
                    return false;
                }
                await Support.update(updateData, { where: { id } });
                return this.show(id);
            } catch (error: Error | any) {
                log.error(error.message);
                throw new Error(error.message);
            }
        }

        public async assign(id: number, data: any): Promise<Support | any> {
            try {
                const updateData = { assigned_to: data.assigned_to };
                const result = await Support.findByPk(id);
                if (!result) {
                    return false;
                }
                await Support.update(updateData, { where: { id } });
                return this.show(result!.id);
            } catch (error: Error | any) {
                log.error(error.message);
                throw new Error(error.message);
            }
        }
}