import { Module } from "../models/module";
import { BaseRepository } from "./base/base.repository";

export class ModuleRepository extends BaseRepository<Module | any> {
    public async index(): Promise<Module[]> {
        let modules = await Module.findAll({
            where: {
                status: 'active',
                parent_id: null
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
        modules.forEach((module: any) => {
            parsedModule.push({
                ...module.dataValues,
                child: module.dataValues.child.map((child: any) => child.name)
            })
        });
        return parsedModule;
    }
}