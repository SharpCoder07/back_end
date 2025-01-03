import { Exclude } from "class-transformer";
import User from "../../models/user";
import { IsUnique } from "../../validators/unique.validator";
import { IsArray, IsEmail, IsNotEmpty, IsOptional, IsString, Length } from "class-validator";
import { BaseDto } from "../base.dto";
import Role from "../../models/role";
import Permission from "../../models/permission";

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
    @IsNotEmpty({ message: 'Please enter the phone no' })
    @IsUnique(User, 'phone', 'id', { message: 'The phone no has already been taken.' })
    phone!: string;

    @Exclude()
    password!: string;

    @IsArray({ message: 'Roles must be an array' })
    @IsOptional()
    roles?: Role[]

    @IsArray({ message: 'Permissions must be an array' })
    @IsOptional()
    permissions?: Permission[]
}