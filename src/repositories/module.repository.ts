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
                parent_id: { [Op.is]: null } as any
            },
            attributes: ['name'],
            include: [
                {
                    model: Module,
                    as: 'child',
                    attributes: ['name'],
                }
            ]
        });
        let parsedModule: any = [];
        modules ?? [].forEach((module: any) => {
            parsedModule.push({
                ...module.dataValues,
                child: module.dataValues.child.map((child: any) => child.name)
            })
        });
        return parsedModule;
       } catch (error: Error | any) {
        log.error("Error in fetching module", error);
        throw new Error(error.message);
       }
    }
    public async show(id:number): Promise<Module | null> {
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
    public async create(data:any): Promise<Module> {
        try {
            const result = await Module.create(data);
            return result;
        } catch (error: Error | any) {
            log.error("Error in creating module", error);
            throw new Error(error.message);
        }
    }
}