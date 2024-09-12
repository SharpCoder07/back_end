import { IsNotEmpty, IsString, MinLength, MaxLength, IsArray, IsInt  } from "class-validator";
import { IsUnique } from "../../validators/configurations-unique.validator";
import { Type } from 'class-transformer';

export class UpdateConfigurationsDto {
    @IsNotEmpty({ message: 'The id field is required.' })
    @IsInt()
    id: number;

    @IsNotEmpty({ message: 'The name field is required.' })
    @MinLength(3, { message: 'The name must be at least 3 characters.' })
    @MaxLength(50, { message: 'The name must be at most 50 characters.' })
    @IsUnique('name', { message: 'The name already has been taken.', context: { id : true } })
    name?: string;

    @IsString()
    @IsNotEmpty({ message: 'The type field is required.' })
    @MaxLength(50, { message: 'The type must be at most 50 characters.' })
    @MinLength(3, { message: 'The type must be at least 3 characters.' })
    @IsUnique('type', { message: 'The type already has been taken.', context: { id : true } })
    type?: string;

    @IsArray()
    @IsNotEmpty({ message: 'The value field is required.' })
    value?: Array<string>;

}