import { Expose } from "class-transformer";
import { BaseDto } from "../base.dto";

export class ModuleDto extends BaseDto{
    @Expose()
    id?: number | string;
    
    @Expose()    
    name?: string;
}