
import { log } from "../config/logger.config";
import Role from "../models/role";
import { BaseRepository } from "./base.repository";
import Permission from "../models/permission";
import { Module } from "../models/module";

export class RolesRepository extends BaseRepository<Role>{
    public async findAll(attributes?: any[]): Promise<Role[] | any>{
        try{
            return Role.findAll({include: [
                    {
                        model: Permission, 
                        attributes: ['id', 'name', 'module']
                    }
                ]});
        }catch(error: any){
            log.error("Error in fetching roles", error);
            throw new Error(error.message); 
        }
    }

    public async create(attributes: any): Promise<Role | any>{
        try{

            const role: Role = await Role.create(
                {... attributes}
            );
            if(!role){
                log.error("Unable to store role");
                throw new Error("Unable to store role");
            }

            return role;
        }catch(error: any){
            log.error("Error in store role", error);
            throw new Error(error); 
        }
    }

    public async findById(id: number | string): Promise<Role | any>{
        try{
            const role: Role | any =  await Role.findByPk(id, {
                include: [
                    {
                        model: Permission, 
                        as: 'permissions',
                        through: { attributes: [] }, 
                        attributes: ['id', 'name', 'parent_id']
                    },
                    {
                        model: Module, 
                        as: 'modules',
                        through: { attributes: [] }, 
                        attributes: ['id', 'name', 'parent_id']
                    }
                ]
            });
            if(!role){
                log.error("Unable to fetch role by id");
                throw new Error("Unable to fetch role by id");
            }
            return role;
        }catch(error: any){
            log.error("Error in fetch role by id:", error);
            throw new Error(error); 
        }
    }

    public async findByName(name: string): Promise<Role | any>{
        try{
            return await Role.findOne({where: { name: name}, include: [
                    {
                        model: Permission, 
                        attributes: ['id', 'name', 'module']
                    },
                    {
                        model: Module, 
                        as: 'modules',
                        through: { attributes: [] }, 
                        attributes: ['id', 'name', 'parent_id']
                    }
                ]});
        }catch(error: any){
            log.error("Error in fetch role by name:", error);
            throw new Error(error); 
        }
    }

    public async update(id: number | string, attributes: any): Promise<Role | any>{
        try{
            const role = await this.findById(id);
            if(!role){
                throw new Error('Role not found');
            }
            return await Role.update(
                {... attributes}, 
                {
                    where: {id}
                }
            );
        }catch(error: any){
            log.error("Error in update role", error);
            throw new Error(error); 
        }
    }

    public async delete(id: number | string): Promise<any>{
        try{
            const result = await Role.destroy(
                {
                    where: {id}
                }
            );
            if(result){
                return true
            }else{
                log.error(`Error in delete role. role id ${id} not found`);
                throw new Error('Error in delete role. role id ${id} not found');
            }
        }catch(error: any){
            log.error("Error in update role", error);
            throw new Error(error); 
        }
    }
}