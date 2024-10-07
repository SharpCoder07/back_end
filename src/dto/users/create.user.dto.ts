import { IsEmail, IsNotEmpty, IsString, Length } from "class-validator";

export class CreateUserDto{
    @IsNotEmpty({ message: 'Please enter the name' })
    @IsString({ message: 'Please enter the valid name' })
    name!: string;    
    
    @IsNotEmpty({ message: 'Please select the company' })
    company_id!: number;

    @IsEmail()
    @IsNotEmpty({ message: 'Please enter the email' })
    email!: string;

    @IsString({ message: 'Please enter the valid phone no' })
    @Length(10, 16, {
        message: 'Phone number must be 10 digits minimum'
    })
    @IsNotEmpty({ message: 'Please enter the phone no' })
    phone!: string;

    @Length(6, 16, {
        message: 'Password must be minimum 6 characters'
    })
    @IsNotEmpty({ message: 'Please enter the password' })
    password!: string;
}
