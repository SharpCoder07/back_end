import { Type } from "class-transformer";
import { IsArray, IsEmail, IsNotEmpty, IsNumberString, IsOptional, IsString, Length, MaxLength, ValidateNested } from "class-validator";
import { IsUnique } from "../../validators/unique.validator";
import  User from "../../models/user";
import { BaseDto } from "../base.dto";
import { IsExists } from "../../validators/exists.validator";
import Department from "../../models/department";
import Designation from "../../models/designation";

export class RegisterDto extends BaseDto{
    
    @IsNotEmpty({ message: 'Please enter the name' })
    @IsString({ message: 'Please enter the valid name' })
    name!: string;    
    
    @IsNotEmpty({ message: 'Please select the company' })
    company_id!: number;

    @IsEmail()
    @IsNotEmpty({ message: 'Please enter the email' })
    @IsUnique(User, 'email', 'id', { message: 'The email has already been taken.' })
    email!: string;

    @IsString({ message: 'Please enter the valid phone no' })
    @Length(10, 16, {
        message: 'Phone number must be 10 digits minimum'
    })
    @IsNotEmpty({ message: 'Please enter the country code' })
    @IsNumberString({}, { message: 'Country code must contain only digits.' })
    @MaxLength(6, { message: 'Country code must be 6 characters maximum' })
    country_code!: string;


    @IsUnique(User, 'phone', 'id', { message: 'The phone no has already been taken.' })
    @IsNotEmpty({ message: 'Please enter the phone no' })
    phone!: string;

    @Length(6, 16, {
        message: 'Password must be minimum 6 characters'
    })
    @IsNotEmpty({ message: 'Please enter the password' })
    password!: string;

    @IsOptional({ message: 'Please select the department' })
    @IsExists(Department, { message: 'The department id is not valid.' })
    department_id!: number;

    @IsOptional({ message: 'Please select the designation' })
    @IsExists(Designation, { message: 'The designation id is not valid.' })
    designation_id!: number;
}
