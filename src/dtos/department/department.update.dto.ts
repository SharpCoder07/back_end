import { IsNotEmpty, IsOptional, IsString, IsNumber, MinLength, MaxLength } from 'class-validator';
import { IsCompanyExists } from '../../validators/company-exists.validators';
import { IsUnique } from '../../validators/unique.validation.helper';
import { Department } from '../../models/department';

export class DepartmentUpdateDto {
    @IsNumber()
    @IsNotEmpty({ message: 'The ID is required' })
    id:number

    @IsNotEmpty({ message: 'The name is required' })
    @IsString()
    @MinLength(3, { message: 'The name must be at least 3 characters long' })
    @MaxLength(50, { message: 'The name must be at most 50 characters long' })
    @IsUnique(Department, 'name', { message: 'The name has already been taken.' })
    name: string;

    @IsNumber()
    @IsNotEmpty()
    @IsCompanyExists({ message: 'Invalid company ID, the company does not exist.' })
    company_id: number;

    @IsOptional()
    @IsString()
    @MaxLength(255, { message: 'The description must be at most 255 characters long' })
    description: string;
}