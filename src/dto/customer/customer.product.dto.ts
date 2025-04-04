import { IsNotEmpty, IsNumber, MaxLength, IsIn } from 'class-validator';
import { IsExists } from '../../validators/exists.validator';
import  Product  from '../../models/product';
import  Customer  from '../../models/customer';

export class CreateCustomerProductDto {
    @IsNotEmpty({ message: 'The customer id field is required.' })
    @IsNumber({}, { message: 'The customer id must be a number.' })
    @IsExists(Customer, { message: 'The customer id is not valid.' })
    customer_id!: number

    @IsNotEmpty({ message: 'The product id field is required.' })
    // @IsExists(Product, { message: 'The product id is not valid.' })
    product_id!: number[]

    @IsNotEmpty({ message: 'The quantity field is required.' })
    quantity!: number

    @IsNotEmpty({ message: 'The start date field is required.' })
    start_date!: Date | null

    @IsNotEmpty({ message: 'The expiry date field is required.' })
    expiry_date!: Date | null

    @IsNotEmpty({ message: 'The invoice no field is required.' })
    @MaxLength(100, { message: 'The invoice no must be less than 100 characters.' })
    invoice_no!: string

    @IsNotEmpty({ message: 'The product type field is required.' })
    @IsIn(['addon', 'fresh', 'renewal'], { message: 'The product type must be either addon, fresh or renewal.' })
    product_type!: string
}