import { IsNotEmpty, IsOptional, IsString, IsEmail, MinLength, IsNumber, IsNumberString, Length, Min,  } from "class-validator";

export class CreateCustomerDto {
    @IsString()
    @IsNotEmpty({ message: 'The company name field is required.' })
    company: string;

    @IsNotEmpty({ message: 'The email field is required.' })
    @IsString()
    vatNumber?: string;

    @IsOptional()
    @IsNumberString({}, { message: 'Mobile number must contain only digits.' })
    @Length(10, 10, { message: 'The mobile number must be a 10-digit number.' })
    phone: string;

    @IsString()
    @IsOptional()
    website: string;


    @IsString()
    @IsOptional()
    group: string;

    @IsString()
    @IsOptional()
    currency: string;

    @IsString()
    @IsOptional()
    address: string;

    @IsNumber()
    @IsOptional()
    zipcode: number;

    @IsString()
    @IsOptional()
    status: string;

    @IsString()
    @IsOptional()
    city: string;

    @IsString()
    @IsOptional()
    state: string;

    @IsString()
    @IsOptional()
    country: string;
}
