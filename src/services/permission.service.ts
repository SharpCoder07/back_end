import { CreatePermissionDto } from "../dto/permissions/create.permission.dto";
import { UpdatePermissionDto } from "../dto/permissions/update.permission.dto";
import { NotFoundException } from "../exceptions/errors/not.found.exception";
import Permission from "../models/permission";
import { PermissionRepository } from "../repositories/permission.repository";
import { ACTION } from "../utils/enum.data";
import { SystemLogsService } from "./system.logs.services";

export class PermissionService{
    private module = 'permission'
    protected logService: SystemLogsService;
    private readonly permissionsRepository: PermissionRepository;

    constructor(){
        this.permissionsRepository = new PermissionRepository();
        this.logService = new SystemLogsService();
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
            const result = await this.permissionsRepository.store(attributes);
            // const logData = {
            //     actioned_by: attributes.user.id,
            //     type: this.module,
            //     type_id: result.id,
            //     action: ACTION.CREATE,
            //     data: attributes || {},
            //     ip_address: attributes.ipAddress,
            //     user_agent: attributes.userAgent,
            //     message: 'Task created successfully'
            // };
            // await this.logService.create(logData);
            return result;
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
            const result = await this.permissionsRepository.update(id, attributes);
            // const logData = {
            //     actioned_by: attributes.user.id,
            //     type: this.module,
            //     type_id: id,
            //     action: ACTION.DELETE,
            //     data: "Permission id: " + id || {},
            //     ip_address: attributes.ipAddress,
            //     user_agent: attributes.userAgent,
            //     message: 'Permission updatec successfully'
            // }
            // await this.logService.create(logData);
            return result;
        } catch (error: any) {
            throw new Error(error); 
        }
    }
    public async destroy(id: number | string, data: any) {
        try {
            const result = await this.permissionsRepository.destroy(id,);
            if (!result) {
                return false;
            } else {
                const logData = {
                    actioned_by: data.user.id,
                    type: this.module,
                    type_id: id,
                    action: ACTION.DELETE,
                    data: "Permission id: " + id || {},
                    ip_address: data.ipAddress,
                    user_agent: data.userAgent,
                    message: 'Permission deleted successfully'
                }
                await this.logService.create(logData);
            }
            return result;
        } catch (error: any) {
            throw new Error(error.message);
        }
    }
}