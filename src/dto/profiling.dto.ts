import { IsNotEmpty, IsOptional, IsString, IsEmail, MinLength, IsNumber, IsNumberString, Length, Min, MaxLength, IsIn } from "class-validator";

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
    phone_no?: string;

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
}

export class UpdateProfilingDto {
    @IsNumber()
    @Min(1, { message: 'ID must be a positive number' })
    @IsNotEmpty({ message: 'The id field is required.' })
    id?: number;
    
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
    phone_no?: string;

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
    @MaxLength(100, { message: 'The product name must be at most 100 characters long' })
    product_name?: string;
}
