import { where } from "sequelize";
import { log } from "../config/logger.config";
import { CreateRoleDto } from "../dto/roles/create.role.dto";
import Role from "../models/role";
import { BaseRepository } from "./base.repository";
import { UpdateRoleDto } from "../dto/roles/update.role.dto";

export class RolesRepository extends BaseRepository<Role>{
    public async findAll(attributes?: any[]): Promise<Role[] | any>{
        try{
            return Role.findAll();
        }catch(error: any){
            log.error("Error in fetching roles", error);
            throw new Error(error.message); 
        }
    }

    public async create(attributes: CreateRoleDto): Promise<Role | any>{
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
            const role: Role | any =  await Role.findByPk(id);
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
            return await Role.findOne({where: { name: name}});
        }catch(error: any){
            log.error("Error in fetch role by name:", error);
            throw new Error(error); 
        }
    }

    public async update(id: number | string, attributes: UpdateRoleDto): Promise<Role | any>{
        try{
            await Role.update(
                {... attributes}, 
                {
                    where: {id}
                }
            );
            return await this.findById(id);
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