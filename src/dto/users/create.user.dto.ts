import 'reflect-metadata';
import { ArrayNotEmpty, IsArray, IsEmail, IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, Length, MaxLength, ValidateNested } from "class-validator";
import { IsUnique } from "../../validators/unique.validator";
import User from "../../models/user";
import { BaseDto } from "../base.dto";
import { STATUS } from '../../utils/enum.data';
import { Expose, Transform, Type } from 'class-transformer';
import { IsExists } from '../../validators/exists.validator';
import Designation from '../../models/designation';
import Department from '../../models/department';
import { CreateProfileDto } from '../profile/create.profile.dto';

export class CreateUserDto extends BaseDto{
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
    @IsNotEmpty({ message: 'Please enter the phone no' })
    @IsUnique(User, 'phone', 'id', { message: 'The phone no has already been taken.' })
    phone!: string;

    @IsNotEmpty({ message: 'Please enter the country code' })
    @MaxLength(6, { message: 'Country code must be 6 characters maximum' })
    country_code!: string;


    @Length(6, 16, {
        message: 'Password must be minimum 6 characters'
    })
    @IsNotEmpty({ message: 'Please enter the password' })
    password!: string;

    @IsEnum(STATUS)
    @IsOptional()
    @Expose()
    @Transform(({ value }) => value ?? STATUS.INACTIVE)
    status?: STATUS = STATUS.INACTIVE;

    @IsArray({ message: 'Roles must be an array' })
    @ArrayNotEmpty({ message: 'The roles field is required.' })
    @IsInt({ each: true, message: 'The roles field must be an array of integers.' })
    roles?: number[] | string[];

    @IsArray()
    @IsOptional()
    @ValidateNested({ each: true })
    permissions?: { 
        module_id: number | string; 
        permission_id: number[] | string[]
    }[];

    @IsNotEmpty({ message: 'Please select the department' })
    @IsExists(Department, { message: 'The department id is not valid.' })
    department_id!: number;

    @IsNotEmpty({ message: 'Please select the designation' })
    @IsExists(Designation, { message: 'The designation_id id is not valid.' })
    designation_id!: number;

    @IsOptional()
    @Type(() => CreateProfileDto)
    profile?: CreateProfileDto;

}
