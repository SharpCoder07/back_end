import { BaseRepository } from "./base/base.repository";
import  Lead  from "../models/lead";

export class LeadRepository extends BaseRepository<Lead> {
   
    async index(): Promise<Lead[]> {
        try {
            return await Lead.findAll();
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    async show(id: number): Promise<Lead> {
        try {
            const result =  await Lead.findByPk(id);
            return result;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }
    async create(data: any): Promise<Lead> {
        try {
            return await Lead.create({ ...data });
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    async update(id: number, data: Lead) {
        try {
            const updatedLead = await Lead.update({ ...data }, { where: { id } });
            return await Lead.findByPk(id);
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }

    async delete(id: number): Promise<Lead> {
        try {
            const deletedLead = await Lead.findByPk(id);
            await Lead.destroy({ where: { id } });
            return deletedLead;
        } catch (error: Error | any) {
            throw new Error(`${error.message}`);
        }
    }
}