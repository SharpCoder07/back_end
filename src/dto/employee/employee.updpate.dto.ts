import { IsNotEmpty, IsOptional, IsString, IsInt, MinLength, MaxLength, IsIn, Matches, IsNumber } from 'class-validator';
import { IsEntityExists } from '../../validators/validate-entity-exists.helper';
import { IsUnique } from '../../validators/unique.validation.helper';
import  Employee  from '../../models/employee';
import  Designation  from '../../models/designation';
import Department from '../../models/department';
import Customer from '../../models/customer';

export class UpdateEmployeeDto {
    @IsNumber()
    @IsNotEmpty({ message: 'The ID is required' })
    id?: number;

    @IsNotEmpty({ message: 'The name field is required.' })
    @IsString()
    @MaxLength(50, { message: 'The name must be less than 50 characters.' })
    first_name?: string;

    @IsOptional()
    @IsString()
    @MaxLength(50, { message: 'The name must be less than 50 characters.' })
    last_name?: string;

    @IsNotEmpty({ message: 'The email field is required.' })
    @IsString()
    @MaxLength(100, { message: 'The email must be less than 100 characters.' })
    @IsUnique(Employee, 'email', { message: 'The email has already been taken.' })
    email?: string;

    @IsNotEmpty({message: 'The phone number field is required.'})
    @MinLength(10, { message: 'The phone number must be at least 10 characters.' })
    @MaxLength(10, { message: 'The phone number must be less than 10 characters.' })
    @Matches(/^[0-9]+$/, { message: 'The phone number must contain only digits.' })
    @IsUnique(Employee, 'phone_no', { message: 'The phone no has already been taken.' })
    phone_no?: string;
   
    @IsNotEmpty({ message: 'The department field is required.' })
    @IsInt()
    @IsEntityExists(Department, { message: 'Department id is not valid.' })
    department_id?: number;

    @IsNotEmpty({ message: 'The designation field is required.' })
    @IsEntityExists(Designation, { message: 'Designation id is not valid.' })
    designation_id?: number;

    @IsNotEmpty({ message: 'The customer field is required.' })
    @IsEntityExists(Customer, { message: 'Customer id is not valid.' })
    @IsInt()
    customer_id?: number;

    @IsOptional()
    @IsString()
    avatar?: string;

    @IsNotEmpty({ message: 'The gender field is required.' })
    @IsIn(['male', 'female', 'other'], { message: 'The gender must be male or female.' })
    gender?: string;
}