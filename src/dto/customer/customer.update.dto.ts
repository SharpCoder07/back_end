import { IsNotEmpty, IsOptional, IsString, IsNumber, IsNumberString, Length, MaxLength, IsEmail, IsEnum } from "class-validator";
import { IsValidGST } from "../../validators/gst.validator";
import { CreateCustomerDto } from "./customer.create.dto";
import { BaseDto } from "../base.dto";
import { Transform } from "class-transformer";

export class UpdateCustomerDto extends BaseDto implements Partial<CreateCustomerDto> {
    @IsNumber()
    id?: number;

    @IsString()
    @IsNotEmpty({ message: 'The company name field is required.' })
    company!: string;

    @IsString()
    @IsOptional()
    @Transform(({ value }) => value === '' ? undefined : value)
    @MaxLength(20, { message: 'The GST number must be less than 20 characters.' })
    @IsEnum(['llp', 'limited', 'private-limited', 'sole-proprietorship', 'other'], { message: 'The company type must be llp, limited, private-limited, sole-proprietorship.' })
    company_type?: string;

    @IsOptional()
    @IsString()
    @MaxLength(15, { message: 'The GST number must be less than 15 characters.' })
    @IsValidGST({ message: 'The GST number is not valid.' })
    gst_no?: string;

    @IsOptional()
    @IsString()
    @IsNumberString({}, { message: 'Country code must contain only digits.' })
    @MaxLength(6, { message: 'Country code must be 6 characters maximum' })
    country_code!: string;

    @IsOptional()
    @IsNotEmpty({ message: 'The phone number field is required.' })
    @IsNumberString({}, { message: 'Phone number must contain only digits.' })
    phone!: string;

    @IsNotEmpty({ message: 'The official email field is required.' })
    @IsString()
    @IsEmail()
    @MaxLength(155, { message: 'The official email must be less than 155 characters.' })
    official_email!: string;

    @IsString()
    @IsOptional()
    website!: string;

    @IsNotEmpty({ message: 'The industry type field is required.' })
    @IsString()
    @IsEnum(['agriculture','automotive','banking','construction','consulting','education','energy','finance','government','healthcare','hospitality','manufacturing','media','retail','research','staffing-and-recruiting','information-technology','transportation','other'], { message: 'The industry type must be one of the predefined values.' })
    industry_type!: string;

    @IsString()
    @IsOptional()
    @IsNotEmpty({ message: 'The currency field is required.' })
    @MaxLength(10, { message: 'The currency must be less than 10 characters.' })
    currency!: string;

    @IsString()
    @IsOptional()
    address!: string;

    @IsOptional()
    @MaxLength(6, { message: 'The zipcode must be at most 6 characters long.' })
    zipcode!: string;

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

    @IsOptional()
    @IsString()
    @MaxLength(255, { message: 'The specify other field must be less than 255 characters.' })
    specify_other!:string

    @IsNotEmpty({ message: 'The employee count field is required.' })
    @IsString()
    employee_count!: string;

    @IsOptional()
    @MaxLength(25, { message: 'The Corporate identification number must be less than 25 characters.' })
    cin_number?: string;

    @IsOptional()
    @Transform(({ value }) => (value === '' ? null : value))
    anniversary?: Date | null;
}
