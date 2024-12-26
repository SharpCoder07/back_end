import { IsNotEmpty, IsOptional, IsString, IsNumberString, Length, MaxLength, IsNumber, Min } from "class-validator";
import { IsValidGST } from "../../validators/gst.validator"; // Import the custom GST validator
import { BaseDto } from "../base.dto";
import { CompanyDto } from "./company.dto";

export class CreateCompanyDto extends BaseDto implements Partial<CompanyDto>{
    @IsString()
    @IsNotEmpty({ message: 'The company name field is required.' })
    company!: string;

    @IsOptional()
    @IsString()
    @IsValidGST({ message: 'The GST number is not valid.' })
    @MaxLength(15, { message: 'The GST number must be less than 15 characters.' })
    gst_no?: string;

    @IsNotEmpty({ message: 'The phone number field is required.' })
    @IsString()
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
