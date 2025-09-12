import { IsNotEmpty, IsOptional, IsString, IsNumberString, Length, MaxLength, IsNumber, Min, IsEmail, IsEnum } from "class-validator";
import { IsValidGST } from "../../validators/gst.validator";
import { BaseDto } from "../base.dto";
import { IsUnique } from "../../validators/unique.validator";
import Customer from "../../models/customer";
import { Expose, Transform } from "class-transformer";
import { BusinessType, CompanyType, STATUS } from "../../utils/enum.data";

export class CreateVendorDto extends BaseDto{
    @IsString()
    @IsNotEmpty({ message: 'The company name field is required.' })
    company!: string;

    @IsString()
    @IsOptional()
    @Transform(({ value }) => value === '' ? undefined : value)
    @MaxLength(20, { message: 'The GST number must be less than 20 characters.' })
    @IsEnum(CompanyType, { message: 'The company type must be llp, limited, private-limited, sole-proprietorship.' })
    company_type?: string;

    @IsOptional()
    @IsString()
    @IsEnum(BusinessType, { message: 'The business type must be one of the predefined values.' })
    business_type?: string;

    @IsOptional()
    @MaxLength(120, { message: 'The associated OEM must be less than 120 characters.' })
    associated_oem?: string;

    @IsOptional()
    pan_no?: string;

    @IsOptional()
    @IsString()
    msme?: string;

    @IsOptional()
    @IsValidGST({ message: 'The GST number is not valid.' })
    @MaxLength(15, { message: 'The GST number must be less than 15 characters.' })
    gst_no?: string;

    @IsOptional()
    @IsNumberString({}, { message: 'CIN number must contain only digits.' })
    @MaxLength(21, { message: 'The CIN number must be less than 21 characters.' })
    cin_no?: string;

    @IsOptional()
    @Length(10, 10, { message: 'The phone number must be a 10-digit number.' })
    official_phone!: string;

    @IsNotEmpty({ message: 'The official email field is required.' })
    @IsEmail()
    @IsUnique(Customer, 'official_email', 'id', { message: 'The official email must be unique.' })
    @MaxLength(155, { message: 'The official email must be less than 155 characters.' })
    official_email!: string;

    @IsString()
    @IsOptional()
    website!: string;

    @IsOptional()
    @MaxLength(10, { message: 'The currency must be less than 10 characters.' })
    currency!: string;

    @IsString()
    @IsOptional()
    address!: string;

    @IsOptional()
    @MaxLength(6, { message: 'The zipcode must be less than 6 characters.' })
    zipcode!: string;

    @IsString()
    @IsOptional()
    city!: string;

    @IsString()
    @IsOptional()
    state!: string;

    @IsOptional()
    country!: string;

    @IsOptional()
    source!: string;

    @IsNotEmpty({ message: 'The industry type field is required.' })
    @IsString()
    @IsEnum(['agriculture','automotive','banking','construction','consulting','education','energy','finance','government','healthcare','hospitality','manufacturing','media','retail','research','staffing-and-recruiting','information-technology','transportation','other'], { message: 'The industry type must be one of the predefined values.' })
    industry_type!: string;

    @IsOptional()
    @MaxLength(255, { message: 'The specify other field must be less than 255 characters.' })
    specify_other!:string

    @IsOptional()
    @IsString()
    employee_count!: string;

    @IsEnum(STATUS)
    @IsOptional()
    @Expose()
    @Transform(({ value }) => value ?? STATUS.INACTIVE)
    status?: STATUS = STATUS.INACTIVE;
}
