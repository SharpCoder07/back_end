import { IsNotEmpty, IsOptional, IsString, IsEmail, MinLength, IsNumber, IsNumberString, Length, Min,  } from "class-validator";

export class CreateCustomerDto {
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
    phone: string;

    @IsString()
    @IsOptional()
    company: string;

    @IsString()
    @IsOptional()
    source: string;

    @IsString()
    @IsOptional()
    status: string;

    @IsString()
    @IsOptional()
    tags: string;

    @IsString()
    @IsOptional()
    value: string;

    @IsString()
    @IsOptional()
    lastContact: string;
}
