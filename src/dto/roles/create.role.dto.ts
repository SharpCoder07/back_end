import { IsArray, IsNotEmpty, IsOptional, IsString, Length } from "class-validator";
import { BaseDto } from "../base.dto";
import Permission from "../../models/permission";

export class CreateRoleDto extends BaseDto{
    label?: string;    
    
    @IsString({message: 'Please enter the valid role name'})
    @IsNotEmpty({ message: 'Please enter the role name' })
    name?: string;

    @IsArray({ message: 'Permissions must be an array' })
    @IsOptional()
    permissions?: Permission[]
}
