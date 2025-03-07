import { IsArray, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength, MinLength, ValidateNested } from "class-validator";
import { BaseDto } from "../base.dto";

export class CreateRoleDto extends BaseDto{
    @IsString({message: 'Please enter the valid label'})
    @MaxLength(60, {message: 'Label should not be exceed 60 characters'})
    @MinLength(3, {message: 'Label should not be less than 3 characters'})
    @IsOptional()
    label?: string;

    @IsNumber()
    @IsOptional()
    parent_id!: number | string

    @IsString({message: 'Please enter the valid role name'})
    @MaxLength(60, {message: 'Name should not be exceed 60 characters'})
    @MinLength(3, {message: 'Name should not be less than 3 characters'})
    @IsNotEmpty({ message: 'Please enter the role name' })
    name?: string;

    @IsArray()
    @IsOptional()
    @ValidateNested({ each: true })
    permissions?: { 
        module_id: number | string; 
        permission_id: number[] | string[]
    }[];
}
  