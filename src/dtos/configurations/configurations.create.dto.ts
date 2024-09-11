import { IsNotEmpty, IsString, MinLength, Length  } from "class-validator";

export class CreateConfigurationsDto {
    @IsNotEmpty({ message: 'The name field is required.' })
    @MinLength(3)
    @Length(50)
    name?: string;

    @IsString()
    @IsNotEmpty({ message: 'The type field is required.' })
    @Length(50)
    @MinLength(3)
    type?: string;

    @IsString()
    @IsNotEmpty({ message: 'The value field is required.' })
    @MinLength(3)
    value?: string;

}