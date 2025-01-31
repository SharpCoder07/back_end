import { IsArray, IsNotEmpty, IsNumber, IsOptional, IsString, Length, MaxLength, ValidateNested } from "class-validator";
import { PermissionDto } from "../permissions/permission.dto";
import { Type } from "class-transformer";
import { BaseDto } from "../base.dto";

export class UpdateRoleDto extends BaseDto{
    @IsString({message: 'Please enter the valid label'})
    @MaxLength(60, {message: 'Label should not be exceed 60 characters'})
    @IsOptional()
    label?: string;

    @IsNumber()
    @IsOptional()
    parent_id!: number | string

    @IsString({message: 'Please enter the valid role name'})
    @MaxLength(60, {message: 'Label should not be exceed 60 characters'})
    @IsNotEmpty({ message: 'Please enter the role name' })
    name?: string;

    @IsArray()
    @IsOptional()
    @ValidateNested({ each: true })
    permissions!: { 
        module_id: number | string; 
        permission_id: number[] | string[]
    }[];
}