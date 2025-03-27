import { IsNotEmpty, IsOptional, IsString, IsNumber, IsNumberString, Length, MaxLength, IsEmail } from "class-validator";
import { IsValidGST } from "../../validators/gst.validator";
import { CreateCustomerDto } from "./customer.create.dto";
import { BaseDto } from "../base.dto";

export class UpdateCustomerDto extends BaseDto implements Partial<CreateCustomerDto> {
    @IsNumber()
    id?: number;

    @IsString()
    @IsNotEmpty({ message: 'The company name field is required.' })
    company!: string;

    @IsOptional()
    @IsString()
    @MaxLength(15, { message: 'The GST number must be less than 15 characters.' })
    @IsValidGST({ message: 'The GST number is not valid.' })
    gst_no?: string;

    @IsOptional()
    @IsNotEmpty({ message: 'The phone number field is required.' })
    @IsNumberString({}, { message: 'Phone number must contain only digits.' })
    @Length(10, 10, { message: 'The phone number must be a 10-digit number.' })
    phone!: string;

    @IsNotEmpty({ message: 'The official email field is required.' })
    @IsString()
    @IsEmail()
    @MaxLength(155, { message: 'The official email must be less than 155 characters.' })
    official_email!: string;

    @IsString()
    @IsOptional()
    website!: string;


    @IsString()
    @IsOptional()
    group!: string;

    @IsString()
    @IsOptional()
    @IsNotEmpty({ message: 'The currency field is required.' })
    @MaxLength(10, { message: 'The currency must be less than 10 characters.' })
    currency!: string;

    @IsString()
    @IsOptional()
    address!: string;

    @IsNumber()
    @IsOptional()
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
