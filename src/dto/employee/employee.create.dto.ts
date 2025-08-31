import { IsNotEmpty, IsOptional, IsString, MaxLength, IsIn, Matches, ValidateIf, IsEmail, IsNumberString } from 'class-validator';
import { IsExists } from '../../validators/exists.validator';
import { IsUnique } from '../../validators/unique.validator';
import { Employee }  from '../../models/employee';
import  Designation  from '../../models/designation';
import Department from '../../models/department';
import Customer from '../../models/customer';
import { Transform } from 'class-transformer';



export class CreateEmployeeDto {
    @IsString()
    @MaxLength(50, { message: 'The name must be less than 50 characters.' })
    first_name?: string;

    @IsOptional()
    @IsString()
    @MaxLength(50, { message: 'The name must be less than 50 characters.' })
    last_name?: string;

    @IsOptional()
    @Transform(({ value }) => value ? value.toLowerCase() : undefined)
    @IsString()
    @IsEmail()
    @MaxLength(100, { message: 'The email must be less than 100 characters.' })
    email?: string;

    @IsOptional()
    @IsString()
    @IsNumberString({}, { message: 'Country code must contain only digits.' })
    @MaxLength(6, { message: 'Country code must be 6 characters maximum' })
    country_code!: string;

    // @IsNotEmpty({message: 'The phone number field is required.'})
    @IsOptional()
    @Matches(/^[0-9]+$/, { message: 'The phone number must contain only digits.' })
    phone?: string;
   
    @ValidateIf((obj) => obj.department_id !== null && obj.department_id !== undefined && obj.department_id !== '')
    @Transform(({ value }) => value === '' ? null : Number(value))
    @IsExists(Department, { message: 'Department id is not valid.' })
    department_id?: number;

    @IsNotEmpty({ message: 'The designation field is required.' })
    @IsExists(Designation, { message: 'Designation id is not valid.' })
    designation_id?: number;

    @IsNotEmpty({ message: 'The customer field is required.' })
    @IsExists(Customer, { message: 'Customer id is not valid.' })
    customer_id?: number;

    @IsOptional()
    @IsString()
    avatar?: string;

    @IsNotEmpty({ message: 'The gender field is required.' })
    @IsIn(['male', 'female', 'other'], { message: 'The gender must be male or female.' })
    gender?: string;
}