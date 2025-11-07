import { Module } from "../models/module";
import { BaseRepository } from "./base/base.repository";
import { Op } from "sequelize";
import { log } from "../config/logger.config";

export class ModuleRepository extends BaseRepository<Module | any> {
    public async index(): Promise<Module[]> {
        try {
            return await Module.findAll({
                where: {
                    status: 'active',
                },
                attributes: ['id', 'name', 'label', 'parent_id'],
                group: ['id', 'name', 'label', 'parent_id'],
                order: [['name', 'ASC']],
            });
        } catch (error: Error | any) {
            log.error("Error in fetching module", error);
            throw error;
        }
    }
    public async show(id: number): Promise<Module | null> {
        try {
            const result = await Module.findByPk(id, {
                attributes: ['id', 'name', 'parent_id', 'label', 'status'],
                include: [
                    {
                        model: Module,
                        as: 'child',
                        attributes: ['name'],
                    }
                ]
            });
            if (!result) {
                return null;
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in fetching module", error);
            throw new Error(error.message);
        }
    }
    public async create(data: any): Promise<Module> {
        try {
            const result = await Module.create(data);
            return result;
        } catch (error: Error | any) {
            log.error("Error in creating module", error);
            throw new Error(error.message);
        }
    }
    public async update(id: number, data: any): Promise<Module | any> {
        try {
            const module = await Module.findByPk(id);
            if (!module) {
                return false;
            }
            return await module.update(data, { where: { id }, returning: true });
        } catch (error: Error | any) {
            log.error("Error in updating module", error);
            throw new Error(error.message);
        }
    }
    public async destroy(id: number): Promise<Module | any> {
        try {
            const module = await Module.findByPk(id);
            if (!module) {
                return false;
            }
            return await Module.destroy({ where: { id } });
        } catch (error: Error | any) {
            log.error("Error in deleting module", error);
            throw new Error(error.message);
        }
    }

    public async list(attributes?: string): Promise<Module[]> {
        try {
            let whereClause: any = {
                status: 'active',
            };

            if (attributes) {
                whereClause.name = { [Op.like]: `%${attributes}%` };
            }
            return await Module.findAll({
                where: whereClause,
                attributes: ['id', 'label', 'name'],
                group: ['id', 'name'],
                order: [['name', 'ASC']],
            });
        } catch (error: any) {
            log.error("Error in fetch list module:", error);
            throw new Error(error);
        }
    }
}