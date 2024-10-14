import { IsNotEmpty, IsOptional, IsString, IsNumber, MinLength, MaxLength } from 'class-validator';

export class DepartmentUpdateDto {
    @IsNumber()
    @IsNotEmpty({ message: 'The ID is required' })
    id?:number

    @IsNotEmpty({ message: 'The name is required' })
    @IsString()
    @MinLength(2, { message: 'The name must be at least 2 characters long' })
    @MaxLength(50, { message: 'The name must be at most 50 characters long' })
    name?: string;

    @IsOptional()
    @IsString()
    @MaxLength(255, { message: 'The description must be at most 255 characters long' })
    description?: string;
}