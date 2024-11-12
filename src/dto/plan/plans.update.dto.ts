import { IsNotEmpty, IsString, MinLength, MaxLength, IsOptional, IsNumber, IsIn } from 'class-validator';
import { IsEntityExists } from '../../validators/validate-entity-exists.helper';
import  Plan  from '../../models/plan';

export class UpdatePlansDto {
    @IsNumber()
    @IsNotEmpty({ message: 'The ID is required' })
    @IsEntityExists(Plan, { message: 'The plan id does not exist' })
    id!: number

    @IsString()
    @IsOptional()
    @MaxLength(20, { message: 'The name must be at most 20 characters long' })
    label!: string

    @IsString()
    @IsNotEmpty({ message: 'The name field is required' })
    @MinLength(2, { message: 'The name must be at least 2 characters long' })
    @MaxLength(60, { message: 'The name must be at most 60 characters long' })
    name?: string

    @IsString()
    @IsOptional()
    @MaxLength(255, { message: 'The description must be at most 255 characters long' })
    description?: string

    @IsString()
    @IsOptional()
    @MaxLength(20, { message: 'The price must be at most 20 characters long' })
    price?: string

    @IsString()
    @IsOptional()
    @IsString()
    @IsIn(['monthly', '3 monthly', '6 monthly','yearly'], { message: 'The billing cycle must be monthly, 3 monthly, 6 monthly or yearly.' })
    billing_cycle?: string
}