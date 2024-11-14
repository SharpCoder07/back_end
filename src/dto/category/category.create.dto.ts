import { IsNotEmpty, IsOptional, IsString, MaxLength } from "class-validator";

export class CreateCategoryDto {
    @IsNotEmpty({ message: 'The name field is required.' })
    @IsString({ message: 'The name must be a string.' })
    @MaxLength(50, { message: 'The name must be at most 60 characters long' })
    name!: string

    @IsString({ message: 'The description must be a string.' })
    @IsOptional()
    @MaxLength(255, { message: 'The description must be at most 255 characters long' })
    description!: string
}