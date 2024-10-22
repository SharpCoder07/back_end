import { IsNotEmpty, IsOptional, IsString, IsEmail, MinLength, IsNumberString, Length, IsNumber, Min, MaxLength, IsIn, IsDate  } from "class-validator";
import { IsEntityExists } from "../../validators/validate-entity-exists.helper";
import  User  from "../../models/user";

export class UpdateLeadDto {
    @IsNumber()
    @Min(1, { message: 'ID must be a positive number' })
    @IsNotEmpty({ message: 'The id field is required.' })
    id?: number;

    @IsNotEmpty({ message: 'The name field is required.' })
    @MinLength(3, { message: 'The name must be at least 3 characters.' })
    @MaxLength(50, { message: 'The name must be less than 50 characters.' })
    name?: string;

    @IsEmail()
    @MaxLength(255, { message: 'The email must be less than 255 characters.' })
    @IsNotEmpty({ message: 'The email field is required.' })
    @IsString()
    email?: string;

    @IsOptional()
    @IsNumberString({}, { message: 'Mobile number must contain only digits.' })
    @Length(10, 10, { message: 'The mobile number must be a 10-digit number.' })
    phone?: string;

    @IsString()
    @IsOptional()
    @MaxLength(255, { message: 'The company name must be less than 255 characters.' })
    company?: string;

    @IsString()
    @IsOptional()
    @MaxLength(50, { message: 'The source must be less than 50 characters.' })
    @IsNotEmpty({ message: 'The source field is required.' })
    source?: string;

    @IsString()
    @IsOptional()
    @MaxLength(255, { message: 'The status must be less than 50 characters.' })
    tags?: string;

    @IsString()
    @IsOptional()
    @MaxLength(50, { message: 'The value must be less than 50 characters.' })
    value?: string;

    @IsDate()
    @IsOptional()
    lastContact?: string;

    @IsString()
    @IsOptional()
    @MaxLength(255, { message: 'The address must be less than 255 characters.' })
    address?: string;

    @IsString()
    @IsOptional()
    @MaxLength(6, { message: 'The zipcode must be less than 6 characters.' })
    zipcode?: string;

    @IsString()
    @IsOptional()
    @MaxLength(50, { message: 'The city must be less than 50 characters.' })
    city?: string;

    @IsString()
    @IsOptional()
    @MaxLength(50, { message: 'The state must be less than 50 characters.' })
    state?: string;

    @IsString()
    @IsOptional()
    @MaxLength(50, { message: 'The country must be less than 50 characters.' })
    country?: string;

    @IsString()
    @IsOptional()
    @MaxLength(255, { message: 'The website must be less than 255 characters.' })
    website?: string;

    @IsString()
    @IsOptional()
    @MaxLength(20, { message: 'The department must be less than 20 characters.' })
    department?: string;

    @IsString()
    @IsOptional()
    @MaxLength(20, { message: 'The designation must be less than 20 characters.' })
    designation?: string;

    
    @IsString()
    @IsOptional()
    @IsIn(['open', 'converted', 'closed', 'lost'], { message: 'The status must be open, converted or closed.' }) 
    status?: string;

    @IsNumber()
    @IsEntityExists(User, { message: 'The assigned user id is not valid.' })
    @IsNotEmpty({ message: 'The assigned user field is required.' })
    assigned_to!: number;

    @IsNumber()
    @IsEntityExists(User, { message: 'The assigned by id is not valid.' })
    @IsNotEmpty({ message: 'The assigned by field is required.' })
    assigned_by!: number;
}
