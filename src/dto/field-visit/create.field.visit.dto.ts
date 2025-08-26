import { Transform } from "class-transformer";
import { IsDate, IsEmail, IsNotEmpty, IsNumber, IsNumberString, IsOptional, IsString, Length, MaxLength } from "class-validator";
import { IsExists } from "../../validators/exists.validator";
import Customer from "../../models/customer";

export class CreateFieldVisitDto {
    @IsNotEmpty({ message: "Customer ID is required" })
    @IsNumber({}, { message: "Customer ID must be a number" })
    @IsExists(Customer, { message: "Customer ID is not valid" })
    customer_id!: number;

    @IsNotEmpty({ message: "Visit date is required" })
    @IsDate({ message: "Visit date must be a date" })
    @Transform(({ value }) => new Date(value), { toClassOnly: true })
    visit_date!: Date;

    @IsNotEmpty({ message: "Origin is required" })
    @IsString({ message: "Origin must be a string" })
    @MaxLength(255, { message: "Origin must be at most 255 characters long" })
    origin!: string;

    @IsNotEmpty({ message: "Destination is required" })
    @IsString({ message: "Destination must be a string" })
    @MaxLength(255, { message: "Destination must be at most 255 characters long" })
    destination!: string;

    @IsOptional()
    @Transform(({ value }) => value === '' ? undefined : value)
    @IsString({ message: "Contact person name must be a string" })
    @MaxLength(50, { message: "Contact person name must be at most 50 characters long" })
    contact_person_name!: string;

    @IsOptional()
    @IsString()
    @IsNumberString({}, { message: 'Country code must contain only digits.' })
    @MaxLength(6, { message: 'Country code must be 6 characters maximum' })
    country_code!: string;

    @IsOptional()
    @Transform(({ value }) => value === '' ? undefined : value)
    @IsString({ message: "Contact person number must be a string" })
    contact_person_number!: string;

    @IsOptional()
    @Transform(({ value }) => value === '' ? undefined : value)
    @IsString({ message: "Contact person email must be a string" })
    @IsEmail({}, { message: "Contact person email must be a valid email address" })
    contact_person_email!: string;

    @IsOptional()
    @IsString({ message: "Remark must be a string" })
    @MaxLength(255, { message: "Remark must be at most 255 characters long" })
    remarks!: string;

    @IsNotEmpty({ message: "Purpose is required" })
    @IsString({ message: "Purpose must be a string" })
    @MaxLength(50, { message: "Purpose must be at most 50 characters long" })
    purpose!: string;

    @IsOptional()
    @IsString({ message: "Image must be a string" })
    @MaxLength(255, { message: "Image must be at most 255 characters long" })
    image!: string;
}