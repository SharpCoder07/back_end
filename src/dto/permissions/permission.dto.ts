import { Expose, Type } from "class-transformer";
import { BaseDto } from "../base.dto";

export class PermissionDto extends BaseDto{
    @Expose()
    id?: number | string;      
    
    @Expose()
    module?: string;    

    @Expose()    
    name?: string;
}