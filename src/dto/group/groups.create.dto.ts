import { IsNotEmpty, IsString, MinLength, MaxLength, IsOptional } from 'class-validator';
export class CreateGroupDto {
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
}