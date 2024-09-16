import { IsNotEmpty, IsOptional, IsString, IsNumber, MinLength, MaxLength } from 'class-validator';
import { IsCompanyExists } from '../../validators/company-exists.validators';
import { IsUnique } from '../../validators/unique.validation.helper';
import { Designation } from '../../models/designation';
import { IsEntityExists } from '../../validators/validate-entity-exists.helper';

export class DesignationUpdateDto {
    @IsNumber()
    @IsNotEmpty({ message: 'The ID is required' })
    id:number

    @IsNotEmpty({ message: 'The name is required' })
    @IsString()
    @MinLength(2, { message: 'The name must be at least 2 characters long' })
    @MaxLength(50, { message: 'The name must be at most 50 characters long' })
    @IsUnique(Designation, 'name', { message: 'The name has already been taken.' })
    name: string;

    @IsNumber()
    @IsNotEmpty({ message: 'The company ID is required' })
    @IsCompanyExists({ message: 'Invalid company ID, the company does not exist.' })
    company_id: number;

    @IsOptional()
    @IsNumber()
    @IsEntityExists(Designation, { message: 'Designation id is not valid.' })
    department_id: number;

    @IsOptional()
    @IsString()
    @MaxLength(255, { message: 'The description must be at most 255 characters long' })
    description: string;
}