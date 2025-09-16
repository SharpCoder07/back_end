import { IsNotEmpty, IsString, IsOptional, IsIn, MaxLength } from "class-validator";
import { IsExists } from "../../validators/exists.validator";
import Customer from "../../models/customer";
import CustomerProduct from "../../models/customer.product";

export class CreateProductTicketDto {
    
    @IsNotEmpty({ message: 'The customer product id field is required.' })
    @IsExists(CustomerProduct, { message: 'The customer product id is not valid.' })
    customer_product_id?: number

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

    @MaxLength(60, { message: 'The reference ticket must be at most 60 characters long' })
    @IsOptional()
    reference_ticket!: string;

    @IsOptional()
    document?: string[];

    @IsString()
    @IsOptional()
    @IsIn(['open', 'closed', 'disputed', 'reopened', 'observation', 'archive', 'in-progress', 'escalated-to-oem'], { message: 'The status must be correct one.' })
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

    @IsOptional()
    @IsString()
    @IsIn(['employee', 'customer', 'user'], { message: 'The creator must be employee, customer or user.' })
    creator!: string;
}