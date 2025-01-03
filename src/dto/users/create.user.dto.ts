import { IsArray, IsEmail, IsNotEmpty, IsOptional, IsString, Length } from "class-validator";
import { UserDto } from "./user.dto";
import { IsUnique } from "../../validators/unique.validator";
import User from "../../models/user";
import { BaseDto } from "../base.dto";
import Role from "../../models/role";
import Permission from "../../models/permission";

export class CreateUserDto extends BaseDto implements Partial<UserDto>{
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

    @IsArray({ message: 'Roles must be an array' })
    @IsOptional()
    roles?: Role[]

    @IsArray({ message: 'Permissions must be an array' })
    @IsOptional()
    permissions?: Permission[]
}
