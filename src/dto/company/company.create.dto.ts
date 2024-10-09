import { IsNotEmpty, IsOptional, IsString, IsNumber, IsNumberString, Length, Min, MaxLength,  } from "class-validator";

export class CreateCompanyDto {
    @IsString()
    @IsNotEmpty({ message: 'The company name field is required.' })
    company!: string;

    @IsOptional()
    @IsString()
    vatNumber?: string;

    @IsOptional()
    @IsNotEmpty({ message: 'The phone number field is required.' })
    @IsNumberString({}, { message: 'Phone number must contain only digits.' })
    @Length(10, 10, { message: 'The phone number must be a 10-digit number.' })
    phone!: string;

    @IsString()
    @IsOptional()
    website!: string;


    @IsString()
    @IsOptional()
    group!: string;

    @IsString()
    @IsNotEmpty({ message: 'The currency field is required.' })
    @MaxLength(10, { message: 'The currency must be less than 10 characters.' })
    currency!: string;

    @IsString()
    @IsOptional()
    address!: string;

    @IsNumber()
    @IsOptional()
    @Min(6, { message: 'The zipcode must be a 6-digit number.' })
    zipcode!: number;

    @IsString()
    @IsOptional()
    city!: string;

    @IsString()
    @IsOptional()
    state!: string;

    @IsString()
    @IsOptional()
    country!: string;

    @IsString()
    @IsOptional()
    source!: string;
}
