import { IsNotEmpty, IsNumber, IsString, MaxLength, IsOptional } from "class-validator";

export class UpdateCategoryDto {
    @IsNotEmpty({ message: 'The id field is required.' })
    @IsNumber()
    id!: number;

    @IsNotEmpty({ message: 'The name field is required.' })
    @IsString()
    @MaxLength(50, { message: 'The name must be at most 60 characters long' })
    name!: string;

    @IsString()
    @IsOptional()
    @MaxLength(255, { message: 'The description must be at most 255 characters long' })
    description!: string;
}