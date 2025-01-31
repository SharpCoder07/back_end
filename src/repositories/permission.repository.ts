import { log } from "../config/logger.config";
import { Module } from "../models/module";
import Permission from "../models/permission";
import Role from "../models/role";
import User from "../models/user";
import { BaseRepository } from "./base.repository";
import { col, fn, Sequelize } from "sequelize";

export class PermissionRepository extends BaseRepository<Permission>{
    public async findAll(attributes?: Permission[]): Promise<Permission[] | Error | any>{
        try{
            return await Permission.findAll( {
                attributes: ['id', 'module_id', 'permissions'],
                group: ['Permission.module_id'],
                include: [
                    {model: Module, attributes: ['id', 'name']}, 
                ]
            });
        }catch(error: Error | any){
            log.error("Error in get permissions", error)
            throw new Error(error.message);
        }
    }

    public async findById(id: number | string): Promise<Permission | Error | any>{
        try{
            return await Permission.findByPk(id, {include: [Module]} );
        }catch(error: Error | any){
            log.error("Error in get permission by id", error)
            throw new Error(error.message);
        }
    }
    
    public async store(attributes: any): Promise<Permission | Error | any>{
        try{
            return await Permission.create(attributes);
        }catch(error: Error | any){
            log.error("Error in create permission", error)
            throw new Error(error.message);
        }
    }

    public async update(id: number | string, attributes: any): Promise<Permission | Error | any>{
        try{
            const permission =  await Permission.update(attributes, {where: {id}});
            return await this.findById(id);
        }catch(error: Error | any){
            log.error("Error in update permission", error)
            throw new Error(error.message);
        }
    }
    public async destroy(id: number | string): Promise<number | any> {
        try {
            return await Permission.destroy({ where: { id } });
        } catch (error: any) {
            log.error('Error in delete permission:', error);
            throw new Error(error.message);
        }
    }
} 