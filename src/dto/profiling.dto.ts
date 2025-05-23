import { IsNotEmpty, IsOptional, IsString, IsEmail, MinLength, IsNumber, IsNumberString, Length, Min, MaxLength, IsIn, Validate } from "class-validator";
import { IsExists } from "../validators/exists.validator";
import User from "../models/user";
import { FileValidator } from "../validators/file.validator";

export class CreateProfilingDto {
    @IsOptional()
    product_id!: number

    @IsNotEmpty({ message: 'The name field is required.' })
    @MinLength(3)
    name?: string;

    @IsEmail()
    @IsNotEmpty({ message: 'The email field is required.' })
    @IsString()
    email?: string;

    @IsOptional()
    @IsString()
    @MaxLength(10, { message: 'The mobile number must be a 10-digit number.' })
    phone?: string;

    @IsNotEmpty({ message: 'The mobile number field is required.' })
    @Length(10, 10, { message: 'The mobile number must be a 10-digit number.' })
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
    @IsOptional()
    company?: string;

    @IsString()
    @IsOptional()
    department?: string;

    @IsString()
    @IsOptional()
    designation?: string;

    @IsString()
    @IsNotEmpty({ message: 'The industry type field is required.' })
    @MaxLength(255, { message: 'The industry type must be less than 15 characters.' })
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

    // @IsNumber()
    @IsOptional()
    assigned_by!: number

    @IsNotEmpty({ message: 'The employee count field is required.' })
    @IsString()
    employee_count!: string;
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
