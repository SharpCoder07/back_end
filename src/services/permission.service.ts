import { CreatePermissionDto } from "../dto/permissions/create.permission.dto";
import { UpdatePermissionDto } from "../dto/permissions/update.permission.dto";
import { NotFoundException } from "../exceptions/errors/not.found.exception";
import Permission from "../models/permission";
import { PermissionRepository } from "../repositories/permission.repository";

export class PermissionService{
    private readonly permissionsRepository: PermissionRepository;

    constructor(){
        this.permissionsRepository = new PermissionRepository();
    }

    public async getAll(attributes?: any[]): Promise<Permission[] | any>{
        try {
            const permissions = await this.permissionsRepository.findAll(attributes);
            if (permissions.length > 0) {                                    
                // const permissionsDao = permissions.map((permission: { get: (arg0: { plain: boolean; }) => any; }) => plainToClass(PermissionDao, permission.get({plain: true})));
                return permissions;
            }else{
                throw new NotFoundException("No data");
            }
        } catch (error: any) {
            throw new Error(error); 
        }
    }

    public async store(attributes: CreatePermissionDto): Promise<Permission | any> {
        try {
            const permission = await this.permissionsRepository.store(attributes);
            if (permission) {
                return permission;//plainToClass(PermissionDao, permission.get({ plain: true }));
            } else {
                throw new NotFoundException("Some error occured");
            }
        } catch (error: any) {
            throw new Error(error); 
        }
    }

    public async getById(id: number | string): Promise<Permission | any>{
        try {
            return await this.permissionsRepository.findById(id);
        } catch (error: any) {
            throw new Error(error); 
        }
    } 

    public async update(id: number | string, attributes: UpdatePermissionDto): Promise<Permission | any> {
        try {
            return await this.permissionsRepository.update(id, attributes);
        } catch (error: any) {
            throw new Error(error); 
        }
    }

}