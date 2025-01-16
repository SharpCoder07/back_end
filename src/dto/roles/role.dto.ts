import { Expose, Type } from "class-transformer";
import { BaseDto } from "../base.dto";
import { PermissionDto } from "../permissions/permission.dto";

export class RoleDto extends BaseDto{
    @Expose()
    label?: string;    

    @Expose()    
    name?: string;

    @Expose()
    @Type(() => PermissionDto)
    permissions?: PermissionDto[]
}