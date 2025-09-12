import { IsNotEmpty, IsOptional, IsString, IsEmail, MinLength, IsNumber, IsNumberString, Length, Min, MaxLength, IsIn, Validate, IsEnum } from "class-validator";
import { IsExists } from "../validators/exists.validator";
import User from "../models/user";
import { FileValidator } from "../validators/file.validator";
import { Transform } from "class-transformer";

export class CreateProfilingDto {
    @IsOptional()
    product_id!: number

    @IsOptional()
    name?: string;

    @IsEmail()
    @IsString()
    @IsOptional()
    @Transform(({ value }) => value === '' ? undefined : value)
    email?: string;

    @IsOptional()
    @IsNumberString({}, { message: 'Country code must contain only digits.' })
    @MaxLength(6, { message: 'Country code must be 6 characters maximum' })
    country_code!: string;

    @IsOptional()
    @IsString()
    @MaxLength(10, { message: 'The mobile number must be a 10-digit number.' })
    phone?: string;

    @IsOptional()
    @Transform(({ value }) => value === '' ? undefined : value)
    mobile_no?: string;

    @IsString()
    @IsOptional()
    address?: string;

    @IsString()
    @IsOptional()
    city?: string;

    @IsString()
    @IsOptional()
    state?: string;

    @IsString()
    @IsOptional()
    country?: string;

    @IsString()
    @MaxLength(255, { message: 'The company name must be less than 255 characters.' })
    @IsNotEmpty({ message: 'The company name field is required.' })
    company?: string;

    @IsString()
    @IsOptional()
    @Transform(({ value }) => value === '' ? undefined : value)
    @MaxLength(20, { message: 'The GST number must be less than 20 characters.' })
    @IsEnum(['llp', 'limited', 'private-limited', 'sole-proprietorship', 'other'], { message: 'The company type must be llp, limited, private-limited, sole-proprietorship.' })
    company_type?: string;

    @IsString()
    @IsOptional()
    department?: string;

    @IsString()
    @IsOptional()
    designation?: string;

    @IsOptional()
    industry_type?: string;

    @IsString()
    @IsOptional()
    source?: string;

    @IsString()
    @IsOptional()
    @IsIn(['pending', 'verified', 'unverified', 'convert'], { message: 'The status must be pending, verified, convert or unverified.' })
    status?: string;

    @IsString()
    @IsOptional()
    @MaxLength(6, { message: 'The zipcode must be less than 6 characters.' })
    zipcode?: string;

    @IsOptional()
    @IsExists(User, { message: 'The assigned to id is not valid.' })
    assigned_to!: number

    @IsOptional()
    assigned_by!: number

    @IsNumber()
    @IsExists(User, { message: 'The field visit assigned user id is not valid.' })
    @IsOptional()
    fv_assigned_to!: number;

    @IsNumber()
    @IsExists(User, { message: 'The field visit assigned by id is not valid.' })
    @IsOptional()
    fv_assigned_by!: number;

    @IsOptional()
    @IsString()
    employee_count!: string;

    @IsOptional()
    @IsString()
    @MaxLength(255, { message: 'The linkedin URL must be less than 255 characters.' })
    linkedin_url!: string;
}

export class UpdateProfilingDto extends CreateProfilingDto {
    @IsNumber()
    @Min(1, { message: 'ID must be a positive number' })
    @IsNotEmpty({ message: 'The id field is required.' })
    id?: number;

}

export class ProfilingStatusChangeDto {
    @IsString()
    @IsIn(['pending', 'verified', 'unverified', 'convert'], { message: 'The status must be pending, verified, convert or unverified.' })
    status?: string;
}

export class ProfilingImportDto {
    @IsNotEmpty({ message: "The file field is required" })
    @Validate(FileValidator, { message: "Invalid file format or file missing" })
    file!: Express.Multer.File;
}
