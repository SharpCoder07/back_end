import { Expose, Type } from "class-transformer";
import { BaseDto } from "../base.dto";
import { PermissionDto } from "../permissions/permission.dto";
import { ModuleDto } from "../module/module.dto";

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
    @Type(() => ModuleDto)
    modules?: ModuleDto[];
}