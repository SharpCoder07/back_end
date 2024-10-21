import { IsNotEmpty, Min, IsString, MaxLength, IsNumber, isNotEmpty  } from "class-validator";
import { IsCompanyExists } from '../../validators/company-exists.validators';

export class UpdateBillingDto {
    @IsNumber()
    @IsNotEmpty()
    id!: number;

    @IsNumber()
    @IsNotEmpty()
    @IsCompanyExists({ message: 'Invalid company ID, the company does not exist.' })
    company_id!: number;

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

    @IsString()
    @IsNotEmpty({ message: 'The zipcode field is required.' })
    // @Min(6, { message: 'The zipcode must be a 6-digit number.' })
    zipcode!: string;
}