import { Exclude, Type } from "class-transformer";
import User from "../../models/user";
import { IsUnique } from "../../validators/unique.validator";
import { IsArray, IsEmail, IsNotEmpty, IsOptional, IsString, Length, MaxLength, ValidateNested } from "class-validator";
import { BaseDto } from "../base.dto";
import Role from "../../models/role";
import Permission from "../../models/permission";
import { IsExists } from "../../validators/exists.validator";
import Department from "../../models/department";
import Designation from "../../models/designation";
import { UpdateProductDto } from "../product/product.update.dto";
import { UpdateProfileDto } from "../profile/update.profile.dto";

export class UpdateUserDto extends BaseDto{
    @IsNotEmpty({ message: 'The id field is required.' })
    id?: number | string;

    constructor(id: number | string) {
        super();
        this.id = id;
    }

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
    @MaxLength(6, { message: 'Country code must be 6 characters maximum' })
    country_code!: string;

    @IsNotEmpty({ message: 'Please enter the phone no' })
    @IsUnique(User, 'phone', 'id', { message: 'The phone no has already been taken.' })
    phone!: string;

    @Exclude()
    password!: string;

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
    @IsExists(Designation, { message: 'The designation id is not valid.' })
    designation_id!: number;

    @IsOptional()
    @Type(() => UpdateProfileDto)
    profile?: UpdateProfileDto;
}