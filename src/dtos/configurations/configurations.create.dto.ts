import { IsNotEmpty, IsString, MinLength, Length, IsArray, Max, MaxLength  } from "class-validator";
import { IsUnique } from "../../validators/configurations-unique.validator";

export class CreateConfigurationsDto {
    @IsNotEmpty({ message: 'The name field is required.' })
    @MinLength(3)
    @MaxLength(50)
    @IsUnique('name', { message: 'The name already has been taken.' })
    name?: string;

    @IsString()
    @IsNotEmpty({ message: 'The type field is required.' })
    @MaxLength(50)
    @MinLength(3)
    @IsUnique('type', { message: 'The type already has been taken.' })
    type?: string;

    @IsArray()
    @IsNotEmpty({ message: 'The value field is required.' })
    value?: Array<string>;

}