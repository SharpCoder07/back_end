import 'reflect-metadata';
import { IsArray, IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, Length, MaxLength, ValidateNested } from "class-validator";
import { IsUnique } from "../../validators/unique.validator";
import User from "../../models/user";
import { BaseDto } from "../base.dto";
import Role from "../../models/role";
import Permission from "../../models/permission";
import { Default } from 'sequelize-typescript';
import { STATUS } from '../../utils/enum.data';
import { Expose, Transform } from 'class-transformer';
import { IsExists } from '../../validators/exists.validator';
import Designation from '../../models/designation';
import Department from '../../models/department';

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
    @IsOptional()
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
    @Transform(({ value }) => value ? new Date(value) : null)
    doj?: Date;

    @IsOptional()
    @Transform(({ value }) => value ? new Date(value) : null)
    dob?: Date;

    @IsOptional()
    @IsString({ message: 'Please enter the valid phone extension' })
    @MaxLength(16, {
        message: 'Phone extension must be maximum 16 characters'
    })
    phone_ex?: string;

    @IsOptional()
    @Transform(({ value }) => value ? new Date(value) : null)
    dol?: Date;

    @IsOptional()
    @IsString({ message: 'Please enter the valid company phone no' })
    @MaxLength(16, {
        message: 'Company phone number must be maximum 16 characters'
    })
    company_phone?: string;
}
