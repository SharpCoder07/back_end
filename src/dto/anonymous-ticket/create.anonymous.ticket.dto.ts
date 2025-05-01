import { IsNotEmpty, IsOptional, IsString, MaxLength, IsIn } from "class-validator";
import { IsExists } from "../../validators/exists.validator";
import Customer from "../../models/customer";
import Product from "../../models/product";

export class CreateAnonymousTicketDto {
    @IsNotEmpty({ message: 'The customer product id field is required.' })
    @IsExists(Product, { message: 'The customer product id is not valid.' })
    product_id?: number

    @IsNotEmpty({ message: 'The customer id field is required.' })
    @IsExists(Customer, { message: 'The customer id is not valid.' })
    customer_id!: number

    @IsNotEmpty({ message: 'The title field is required.' })
    @MaxLength(60, { message: 'The title must be at most 60 characters long' })
    title!: string;

    @IsNotEmpty()
    @IsString()
    @MaxLength(255, { message: 'The description must be at most 255 characters long' })
    description!: string;

    @IsOptional()
    document?: string[];

    @IsString()
    @IsOptional()
    @IsIn(['open', 'closed', 'disputed', 'reopened'], { message: 'The status must be open, closed, disputed or reopened.' })
    status!: string;

    @IsNotEmpty()
    @IsString()
    @IsIn(['high', 'medium', 'low', 'urgent'], { message: 'The priority must be high, medium, low or urgent.' })
    priority!: string;

    @IsOptional()
    // @IsExists(Employee, { message: 'The assigned to id is not valid.' })
    assigned_to!: number;

    // @IsExists(Employee, { message: 'The assigned by id is not valid.' })
    @IsOptional()
    assigned_by!: number;

}