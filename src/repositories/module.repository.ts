import { Module } from "../models/module";
import { BaseRepository } from "./base/base.repository";
import { Op } from "sequelize";
import { log } from "../config/logger.config";

export class ModuleRepository extends BaseRepository<Module | any> {
    public async index(): Promise<Module[]> {
        try {
            let modules = await Module.findAll({
                where: {
                    status: 'active',
                    // parent_id: { [Op.is]: null }
                },
                attributes: ['name'],
                include: [
                    {
                        model: Module,
                        as: 'child',
                        attributes: ['name'],
                    },
                ],
                order: [['name', 'ASC']],
            });
            console.log('modules', modules);
            // let parsedModule: any = [];
            // modules.forEach((module: any) => {
            //     parsedModule.push({
            //         ...module.dataValues,
            //         child: (module.dataValues.child || []).map((child: any) => child.name),
            //     })
            // });
            return modules;
        } catch (error: Error | any) {
            log.error("Error in fetching module", error);
            throw new Error(error.message);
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
}