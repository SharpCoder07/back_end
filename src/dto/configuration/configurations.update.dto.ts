import { IsNotEmpty, IsString, MinLength, MaxLength, IsArray, IsInt, IsNumber  } from "class-validator";
import { IsEntityExists } from "../../validators/validate-entity-exists.helper";
import Customer from "../../models/customer";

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
    @IsNotEmpty({ message: 'The customer id field is required.' })
    @IsEntityExists(Customer, { message: 'Customer id is not valid.' })
    customer_id?: number;
}