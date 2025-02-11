import { IsIn, IsNotEmpty, IsNumber, IsString, MaxLength } from "class-validator";
import { IsExists } from "../../validators/exists.validator";
import Employee from "../../models/employee";
import Product from "../../models/product";
import FeedbackLink from "../../models/feedback.link";

export class CreateFeedbackDto {
    @IsNotEmpty({ message: 'The employee id field is required.' })
    @IsExists(Employee, { message: 'The employee id does not exist.' })
    employee_id!: number;

    @IsNotEmpty({ message: 'The product id field is required.' })
    @IsExists(Product, { message: 'The product id does not exist.' })
    product_id!: number;

    @IsNotEmpty({ message: 'The feedback link id field is required.' })
    @IsExists(FeedbackLink, { message: 'The feedback link id does not exist.' })
    feedback_link_id!: number;

    @IsNotEmpty({ message: 'The feedback field is required.' })
    @MaxLength(255, { message: 'The feedback must be at most 255 characters long' })
    @IsString()
    feedback!: string;

    @IsNotEmpty({ message: 'The rating field is required.' })
    @IsNumber()
    @IsIn([1, 2, 3, 4, 5], { message: 'The rating must be between 1 and 5.' })
    rating!: number;
}