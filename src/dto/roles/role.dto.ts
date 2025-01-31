import { Expose, Type } from "class-transformer";
import { BaseDto } from "../base.dto";
import { PermissionDto } from "../permissions/permission.dto";

export class RoleDto extends BaseDto{
    @Expose()
    label?: string;    

    @Expose()    
    name?: string;
    @Expose()
    parent_id!: number | string

    @Expose()
    @Type(() => RoleDto)
    roles?: RoleDto[];
    
    @Expose()
    @Type(() => PermissionDto)
    permissions?: PermissionDto[];
}