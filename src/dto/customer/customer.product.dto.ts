import { Transform } from 'class-transformer';
import { IsIn, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength } from 'class-validator';
import BillingAddress from '../../models/billing.address';
import Customer from '../../models/customer';
import { IsExists } from '../../validators/exists.validator';

export class CreateCustomerProductDto {
    @IsNotEmpty({ message: 'The customer id field is required.' })
    @IsNumber({}, { message: 'The customer id must be a number.' })
    @IsExists(Customer, { message: 'The customer id is not valid.' })
    customer_id!: number

    @IsNotEmpty({ message: 'The BillingAddress id field is required.' })
    @IsNumber({}, { message: 'The BillingAddress id must be a number.' })
    @IsExists(BillingAddress, { message: 'The BillingAddress id is not valid.' })
    billing_address_id!: number

    @IsNotEmpty({ message: 'The product id field is required.' })
    // @IsExists(Product, { message: 'The product id is not valid.' })
    product_id!: number[]

    @IsOptional()
    renewal_id!: string

    @Transform(({ value }) => {
        if (value === "" || value === null) return undefined;
        return Number(value);
    })
    parent_id?: number;

    @IsNotEmpty({ message: 'The quantity field is required.' })
    quantity!: number

    @IsOptional()
    start_date!: Date | null

    @IsOptional()
    expiry_date!: Date | null

    @IsNotEmpty({ message: 'The invoice no field is required.' })
    @MaxLength(100, { message: 'The invoice no must be less than 100 characters.' })
    invoice_no!: string

    @IsNotEmpty({ message: 'The product type field is required.' })
    @IsIn(['addon', 'fresh', 'renewal'], { message: 'The product type must be either addon, fresh or renewal.' })
    product_type!: string

    @IsNotEmpty({ message: 'The status field is required.' })
    @IsIn(['active', 'inactive', 'renewed', 'expired'], { message: 'The status must be either active, inactive, renewed, expired.' })
    status!: string

    @IsString()
    @IsOptional()
    vendor!: string;

    @IsString()
    @IsOptional()
    domain_tenant!: string;

    @IsOptional()
    description!: string

    @IsOptional()
    @MaxLength(255, { message: 'The reason must be at most 255 characters long' })
    reason!: string

    @IsOptional()
    @MaxLength(255, { message: 'The payment terms must be at most 255 characters long' })
    @IsIn(['daily', 'weekly', 'monthly', 'monthly_with_annual_commitment', 'quarterly', '6_months', 'annual', '2_years', '3_years', '5_years'],
        { message: 'The payment terms must be one of the following: daily, weekly, monthly, monthly_with_annual_commitment, quarterly, 6_months, annual, 2_years, 3_years, 5_years.' })
    payment_terms!: string
}