import { plainToClass, plainToInstance } from "class-transformer";
import { CreateRoleDto } from "../dto/roles/create.role.dto";
import { UpdateRoleDto } from "../dto/roles/update.role.dto";
import Role from "../models/role";
import { RolesRepository } from "../repositories/roles.repository";
import { NotFoundException } from "../exceptions/errors/not.found.exception";
import { SystemLogsService } from "./system.logs.services";
import { ACTION } from "../utils/enum.data";

export class RolesService{
    private readonly rolesRepository: RolesRepository;
    protected logService: SystemLogsService;
    private module = 'role';

    constructor(){
        this.rolesRepository = new RolesRepository();
        this.logService = new SystemLogsService();
    }

    public async getAll(attributes?: any[]): Promise<Role[] | any>{
        try {
            const roles = await this.rolesRepository.findAll();
            if(roles){
                return roles.map((role: { get: (arg0: { plain: boolean; }) => any; }) => plainToInstance(Role, role.get({plain: true})))
            }else{
                throw new NotFoundException("No roles");
            }
        } catch (error: any) {
            throw new Error(error); 
        }
    }

    public async store(attributes: CreateRoleDto): Promise<Role | any> {
        try {
            const role = await this.rolesRepository.create(attributes);
            if(attributes.permissions && attributes.permissions.length > 0){
                for(const permission of attributes.permissions){
                    for (const permId of permission.permission_id) {
                        await role.$add("permissions", permId, { through: { module_id: permission.module_id} });
                    }
                }
            }
            const logData = {
                actioned_by: attributes.user.id ?? 0,
                type: this.module,
                type_id: role.id,
                action: ACTION.CREATE,
                data: attributes || {},
                ip_address: attributes.ipAddress,
                user_agent: attributes.userAgent,
                message: 'Role created successfully'
            };
            await this.logService.create(logData);
            return role;   
        } catch (error: any) {
            throw new Error(error); 
        }
    }

    public async getById(id: number | string): Promise<Role | any>{
        try {
            return await this.rolesRepository.findById(id);
        } catch (error: any) {
            throw new Error(error.message); 
        }
    } 

    public async getByName(name: string): Promise<Role | any>{
        try {
            return await this.rolesRepository.findByName(name);
        } catch (error: any) {
            throw new Error(error); 
        }    
    } 

    public async update(id: number | string, attributes: UpdateRoleDto): Promise<Role | any> {
        try {
            const role = await this.getById(id);
            if (!role) {
                console.error(`CRITICAL ERROR: Role with ID ${id} DOES NOT EXIST in the database!`);
                throw new Error(`Role with ID ${id} not found in the database.`); // Stop execution
            }
            await this.rolesRepository.update(id, attributes);
            if(attributes.permissions && attributes.permissions.length > 0){
                await role.$set("permissions", []);
                for(const permission of attributes.permissions){
                    for (const permId of permission.permission_id) {
                        await role.$add("permissions", permId, { through: { module_id: permission.module_id} });
                    }
                }
            }
            const logData = {
                actioned_by: attributes.user.id,
                type: this.module,
                type_id: role.id,
                action: ACTION.UPDATE,
                data: attributes || {},
                ip_address: attributes.ipAddress,
                user_agent: attributes.userAgent,
                message: 'Role updated successfully'
            };
            await this.logService.create(logData);
            return await this.getById(id);
        } catch (error: any) {
            throw new Error(error); 
        }
    }

    public async delete(id: number | string, data: any): Promise<any> {
        try {
            const result = await this.rolesRepository.delete(id);
            if (!result) {
                throw new Error("Error in delete role due to some issue!");
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.DELETE,
                    data: result || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Role id: ' + id + ' deleted successfully.'
                }
                await this.logService.create(logData);
            }
        } catch (error: any) {
            throw new Error(error); 
        }   
    }
}