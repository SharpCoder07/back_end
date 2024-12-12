import { IsNotEmpty, IsOptional, IsString, IsNumber, MinLength, MaxLength } from 'class-validator';
import { IsUnique } from '../../validators/unique.validation.helper';
import Designation from '../../models/designation';
import { IsEntityExists } from '../../validators/validate-entity-exists.helper';
import Department from '../../models/department';

export class DesignationUpdateDto {
    @IsNumber()
    @IsNotEmpty({ message: 'The ID is required' })
    id?:number

    @IsNotEmpty({ message: 'The name is required' })
    @IsString()
    @MinLength(2, { message: 'The name must be at least 2 characters long' })
    @MaxLength(50, { message: 'The name must be at most 50 characters long' })
    @IsUnique(Designation, 'name', { message: 'The name has already been taken.' })
    name?: string;

    @IsOptional()
    @IsNumber()
    @IsEntityExists(Department, { message: 'Designation id is not valid.' })
    department_id?: number;

    @IsOptional()
    @IsString()
    @MaxLength(255, { message: 'The description must be at most 255 characters long' })
    description?: string;
}