import { IsNotEmpty, IsString, MinLength, MaxLength, IsOptional, IsIn, IsBoolean, ValidateIf, IsArray, ArrayNotEmpty,  } from 'class-validator';
export class CreatePlansDto {
    @IsString()
    @IsOptional()
    @MaxLength(100, { message: 'The name must be at most 100 characters long' })
    label!: string

    @IsString()
    @IsNotEmpty({ message: 'The name field is required' })
    @MinLength(2, { message: 'The name must be at least 2 characters long' })
    @MaxLength(100, { message: 'The name must be at most 100 characters long' })
    name?: string

    @IsString()
    @IsOptional()
    @MaxLength(255, { message: 'The description must be at most 255 characters long' })
    description?: string

    @IsString()
    @IsOptional()
    @ValidateIf(o => o.is_billing_cycle)
    @MaxLength(20, { message: 'The price must be at most 20 characters long' })
    price?: string

    @IsOptional()
    @IsString()
    @ValidateIf(o => o.is_billing_cycle)
    @IsIn(['monthly', '3 monthly', '6 monthly','yearly'], { message: 'The billing cycle must be monthly, 3 monthly, 6 monthly or yearly.' })
    duration?: string

    @IsBoolean()
    @IsOptional()
    is_billing_cycle?: boolean

    @IsNotEmpty({ message: 'The no of tickets field is required' })
    no_of_tickets?: number

    @IsArray({ message: 'The checklists field must be an array' })
    @ArrayNotEmpty({ message: 'The checklists array must have at least one element' })
    checklists?: number[];
}