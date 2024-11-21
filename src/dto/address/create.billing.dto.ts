import { IsNotEmpty, IsString, MaxLength, IsNumber, Min  } from "class-validator";
import { IsCompanyExists } from '../../validators/company-exists.validators';
import { IsEntityExists } from "../../validators/validate-entity-exists.helper";
import Customer from "../../models/customer";


export class CreateBillingDto {
    @IsNumber()
    @IsNotEmpty({ message: 'The customer id field is required.' })
    @IsEntityExists(Customer, { message: 'Invalid customer ID, the customer does not exist.' })
    customer_id!: number;

    @IsString()
    @IsNotEmpty({ message: 'The address field is required.' })
    @MaxLength(255)
    address!: string;

    @IsString()
    @IsNotEmpty({ message: 'The city field is required.' })
    @MaxLength(50)
    city!: string;
    
    @IsString()
    @IsNotEmpty({ message: 'The state field is required.' })
    @MaxLength(50)
    state!: string;
    
    @IsString()
    @IsNotEmpty({ message: 'The country field is required.' })
    @MaxLength(50)
    country!: string;

    @IsNumber()
    @IsNotEmpty({ message: 'The zipcode field is required.' })
    @Min(6, { message: 'The zipcode must be a 6-digit number.' })
    zipcode!: string;
}