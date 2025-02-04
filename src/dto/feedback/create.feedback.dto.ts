import { IsIn, IsNotEmpty, IsNumber, IsString, MaxLength } from "class-validator";
import { IsExists } from "../../validators/exists.validator";
import Employee from "../../models/employee";
import Customer from "../../models/customer";

export class CreateFeedbackDto {
    @IsNotEmpty({ message: 'The employee id field is required.' })
    @IsExists(Employee, { message: 'The employee id does not exist.' })
    employee_id!: number;

    @IsNotEmpty({ message: 'The customer id field is required.' })
    @IsExists(Customer, { message: 'The customer id does not exist.' })
    customer_id!: number;

    @IsNotEmpty({ message: 'The title field is required.' })
    @MaxLength(60, { message: 'The title must be at most 60 characters long' })
    @IsString()
    title!: string;

    @IsNotEmpty({ message: 'The description field is required.' })
    @MaxLength(255, { message: 'The description must be at most 255 characters long' })
    @IsString()
    description!: string;

    @IsNotEmpty({ message: 'The rating field is required.' })
    @IsNumber()
    @IsIn([1, 2, 3, 4, 5], { message: 'The rating must be between 1 and 5.' })
    rating!: number;
}