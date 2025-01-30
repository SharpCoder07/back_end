import { ArrayMinSize, ArrayNotEmpty, IsArray, IsEnum, IsIn, IsNotEmpty, IsOptional, IsString } from "class-validator";
import { PERMISSIONS } from "../../utils/enum.data";
import { BaseDto } from "../base.dto";
import Permission from "../../models/permission";
import { IsUniqueArrayElement } from "../../validators/unique.array.field.validator";
import { IsUnique } from "../../validators/unique.validator";

export class CreatePermissionDto extends BaseDto{
    @IsNotEmpty()
    @IsUnique(Permission, 'name', 'id')
    @IsEnum(PERMISSIONS, {
        each: true,
        message: `Permission must be one of: ${Object.values(PERMISSIONS).join(', ')}`,
    })
    name!: string;

    @IsString()
    @IsOptional()
    description!: string;
}