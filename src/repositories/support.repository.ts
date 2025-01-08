import { Support } from "../models/support";
import { BaseRepository } from "./base.repository";

export class SupportRepository extends BaseRepository<Support> {
    public async findAll(): Promise<Support[]> {
        try {
            const supports = await Support.findAll();
            if (!supports) {
                return [];
            }
            return supports;
        } catch (error: any) {
            throw new Error(error.message);
        }
    }

    public async show(id: number): Promise<Support | any> {
        try {
            const support = await Support.findByPk(id);
            if (!support) {
                return false;
            }
            return support;
        } catch (error: any) {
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
            return support;
        } catch (error: any) {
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
            throw new Error(error.message);
        }
    }
}