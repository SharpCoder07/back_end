import { IsNotEmpty, IsNumber } from 'class-validator';
import { IsExists } from '../../validators/exists.validator';
import  Product  from '../../models/product';
import  Customer  from '../../models/customer';
import { Is } from 'sequelize-typescript';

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
}