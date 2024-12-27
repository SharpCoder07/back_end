import { IsEmail, IsNotEmpty, IsString, Length } from "class-validator";
import { UserDto } from "./user.dto";
import { IsUnique } from "../../validators/unique.validator";
import User from "../../models/user";

export class CreateUserDto implements Partial<UserDto>{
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
}
