import { IsNotEmpty, IsString } from "class-validator";
import { IsExists } from "../../validators/exists.validator";
import Product from "../../models/product";
import Customer from "../../models/customer";

export class CheckActiveLinkDto {
    @IsNotEmpty({ message: 'Please enter the product id.' })
    @IsExists(Product, { message: 'The product id is not valid.' })
    product_id!: number

    @IsNotEmpty({ message: 'Please enter the customer id' })
    @IsExists(Customer, { message: 'The customer id is not valid.' })
    customer_id!: string
}