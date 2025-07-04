import { IsNotEmpty, IsOptional, IsString, MinLength, MaxLength, IsIn, Matches, ValidateIf } from 'class-validator';
import { IsExists } from '../../validators/exists.validator';
import { IsUnique } from '../../validators/unique.validator';
import { Employee }  from '../../models/employee';
import  Designation  from '../../models/designation';
import Department from '../../models/department';
import Customer from '../../models/customer';
import { Transform } from 'class-transformer';



export class CreateEmployeeDto {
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
    @IsUnique(Employee, 'email', 'id', { message: 'The email has already been taken.' })
    email?: string;

    // @IsNotEmpty({message: 'The phone number field is required.'})
    @IsOptional()
    @MinLength(10, { message: 'The phone number must be at least 10 characters.' })
    @MaxLength(10, { message: 'The phone number must be less than 10 characters.' })
    @Matches(/^[0-9]+$/, { message: 'The phone number must contain only digits.' })
    @IsUnique(Employee, 'phone', 'id', { message: 'The phone no has already been taken.' })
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