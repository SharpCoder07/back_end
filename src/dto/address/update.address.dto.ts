import { IsNotEmpty, IsOptional, IsString, Matches, MaxLength, MinLength } from "class-validator";
import Customer from "../../models/customer";
import { IsExists } from "../../validators/exists.validator";
import { CreateAddressDto } from "./create.address.dto";
export class UpdateAddressDto implements Partial<CreateAddressDto> {

    @IsNotEmpty({ message: 'The customer id field is required.' })
    @IsExists(Customer, { message: 'Invalid customer ID, the customer does not exist.' })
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

    @IsString({ message: 'The zipcode must be a string.' })
    @IsNotEmpty({ message: 'The zipcode field is required.' })
    @MinLength(6, { message: 'The zipcode must be a 6-digit number.' })
    @MaxLength(6, { message: 'The zipcode must be at most 6 characters long.' })
    zipcode!: string;


    @IsOptional()
    @Matches(/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/, {
        message: 'Invalid GST No format',
    })    
    gst_no?: string;
}