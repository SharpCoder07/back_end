import {IsNotEmpty,IsString, MaxLength , MinLength } from "class-validator";

export class CreateIndustryTypeDto {
    @IsNotEmpty({ message: 'The name is required' })
       @IsString()
       @MinLength(2, { message: 'The name must be at least 2 characters long' })
       @MaxLength(50, { message: 'The name must be at most 50 characters long' })
       name?: string;
}
