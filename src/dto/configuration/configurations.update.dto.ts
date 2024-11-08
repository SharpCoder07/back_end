import { IsNotEmpty, IsString, MinLength, MaxLength, IsArray, IsInt, IsNumber  } from "class-validator";
import { IsEntityExists } from "../../validators/validate-entity-exists.helper";
import { Company } from "../../models/company";

export class UpdateConfigurationsDto {
    @IsNotEmpty({ message: 'The id field is required.' })
    @IsInt()
    id!: number;

    @IsNotEmpty({ message: 'The name field is required.' })
    @MinLength(3, { message: 'The name must be at least 3 characters.' })
    @MaxLength(50, { message: 'The name must be at most 50 characters.' })
    name?: string;

    @IsString()
    @IsNotEmpty({ message: 'The type field is required.' })
    @MaxLength(50, { message: 'The type must be at most 50 characters.' })
    @MinLength(3, { message: 'The type must be at least 3 characters.' })
    type?: string;

    @IsArray()
    @IsNotEmpty({ message: 'The value field is required.' })
    value?: Array<string>;

    @IsNumber()
    @IsNotEmpty({ message: 'The company id field is required.' })
    @IsEntityExists(Company, { message: 'Company id is not valid.' })
    company_id?: number;
}