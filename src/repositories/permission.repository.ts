import { log } from "../config/logger.config";
import { CreatePermissionDto } from "../dto/permissions/create.permission.dto";
import { UpdatePermissionDto } from "../dto/permissions/update.permission.dto";
import Permission from "../models/permission";
import Role from "../models/role";
import User from "../models/user";
import { BaseRepository } from "./base.repository";

export class PermissionRepository extends BaseRepository<Permission>{
    public async findAll(attributes?: Permission[]): Promise<Permission[] | Error | any>{
        try{
            return await Permission.findAll( {include: [{model: User, attributes: ['id', 'name']}, {model: Role, attributes: ['id', 'name']}]} );
        }catch(error: Error | any){
            log.error("Error in get permissions", error)
            throw new Error(error.message);
        }
    }

    public async findById(id: number | string): Promise<Permission | Error | any>{
        try{
            return await Permission.findByPk(id, {include: [User, Role]} );
        }catch(error: Error | any){
            log.error("Error in get permission", error)
            throw new Error(error.message);
        }
    }
    public async store(attributes: any): Promise<Permission | Error | any>{
        try{
            return await Permission.create({...attributes});
        }catch(error: Error | any){
            log.error("Error in create permission", error)
            throw new Error(error.message);
        }
    }

    public async update(id: number | string, attributes: any): Promise<Permission | Error | any>{
        try{
            console.log("attributes", attributes)
            await Permission.update({...attributes}, {where: {id}});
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