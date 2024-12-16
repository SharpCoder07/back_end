import { IsNotEmpty, IsOptional, IsString, IsEmail, MinLength, IsNumber, IsNumberString, Length, Min, MaxLength, IsIn } from "class-validator";
import { IsEntityExists } from "../validators/validate-entity-exists.helper";
import User from "../models/user";

export class CreateProfilingDto {
    @IsNotEmpty({ message: 'The name field is required.' })
    @MinLength(3)
    name?: string;

    @IsEmail()
    @IsNotEmpty({ message: 'The email field is required.' })
    @IsString()
    email?: string;

    @IsOptional()
    @IsNumberString({}, { message: 'Mobile number must contain only digits.' })
    @Length(10, 10, { message: 'The mobile number must be a 10-digit number.' })
    phone?: string;

    @IsNotEmpty({ message: 'The mobile number field is required.' })
    @IsNumberString({}, { message: 'Mobile number must contain only digits.' })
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
    @IsOptional()
    source?: string;

    @IsString()
    @IsOptional()
    @IsIn(['pending', 'verified', 'unverified'], { message: 'The status must be pending, verified or unverified.' })
    status?: string;

    @IsString()
    @IsOptional()
    @MaxLength(100, { message: 'The product name must be at most 100 characters long' })
    product_name?: string;

    @IsString()
    @IsOptional()
    @MaxLength(6, { message: 'The zipcode must be less than 6 characters.' })
    zipcode?: string;

    @IsEntityExists(User, { message: 'The assigned to id is not valid.' })
    @IsNotEmpty({ message: 'The assigned to field is required.' })
    @IsNumber()
    assigned_to!: number

    // @IsEntityExists(User, { message: 'The assigned by id is not valid.' })
    // @IsNumber()
    assigned_by!: number
}

export class UpdateProfilingDto  extends CreateProfilingDto {
    @IsNumber()
    @Min(1, { message: 'ID must be a positive number' })
    @IsNotEmpty({ message: 'The id field is required.' })
    id?: number;
    
}
