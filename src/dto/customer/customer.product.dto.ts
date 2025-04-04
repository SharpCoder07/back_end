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

    @IsNotEmpty({ message: 'The proposal no field is required.' })
    @MaxLength(100, { message: 'The proposal no must be less than 100 characters.' })
    proposal_no!: string

    @IsNotEmpty({ message: 'The purchase date field is required.' })
    purchase_date!: Date | null

    @IsNotEmpty({ message: 'The start date field is required.' })
    start_date!: Date | null

    @IsNotEmpty({ message: 'The expiry date field is required.' })
    expiry_date!: Date | null

    @IsNotEmpty({ message: 'The licence no field is required.' })
    @MaxLength(100, { message: 'The licence no must be less than 100 characters.' })
    licence_no!: string

    @IsNotEmpty({ message: 'The invoice no field is required.' })
    @MaxLength(100, { message: 'The invoice no must be less than 100 characters.' })
    invoice_no!: string

    @IsNotEmpty({ message: 'The billing cycle field is required.' })
    @IsIn(['monthly', '3-monthly','6-monthly','yearly'], { message: 'The billing cycle must be one of the following: monthly, 3-monthly, 6-monthly, yearly.' })
    billing_cycle!: string
}