import { IsIn, IsNotEmpty, IsString, MaxLength } from "class-validator";
import Customer from "../../models/customer";
import { IsExists } from "../../validators/exists.validator";
import Product from "../../models/product";
import { IsUnique } from "../../validators/unique.validator";
import FeedbackLink from "../../models/feedback.link";

export class CreateFeedbackLinkDto {
    @IsExists(Customer, { message: 'The customer id is not valid.' })
    @IsNotEmpty({ message: 'The customer id field is required.' })
    customer_id?: number;

    @IsExists(Product, { message: 'The product id is not valid.' })
    @IsNotEmpty({ message: 'The product id field is required.' })
    product_id?: number;

    @IsNotEmpty({ message: 'The link field is required.' })
    @IsString({ message: 'The link must be a string.' })
    @MaxLength(255, { message: 'The link must be at most 255 characters long.' })
    @IsUnique(FeedbackLink, 'link', 'id', { message: 'The link must be unique.' })
    link!: string;

    @IsIn(['product_feedback', 'service_feedback', 'general_feedback'], { message: 'The type must be product_feedback, service_feedback or general_feedback.' })
    type!: string;

}