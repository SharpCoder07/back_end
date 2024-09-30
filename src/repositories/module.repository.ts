import { Module } from "../models/module";
import { BaseRepository } from "./base/base.repository";

export class ModuleRepository extends BaseRepository<Module> {
    public async index() {
        return await Module.findAll({
            where: {
                status: 'active',
                parent_id: null
            },
            attributes: ['id', 'name', 'parent_id', 'status'],
            include: [
                {
                    model: Module,
                    as: 'child',
                    attributes: ['name'],
                }
            ]
        });
    }
}