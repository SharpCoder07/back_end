import { IsNotEmpty, IsOptional, IsString, MaxLength } from "class-validator";
import { IsExists } from "../../validators/exists.validator";
import CustomerCategory from "../../models/customer.category";

export class CreateCustomerCategoryDto {
    @IsNotEmpty({ message: 'The name field is required.' })
    @MaxLength(100, { message: 'The name must be at most 100 characters long.' })
    @IsString()
    name!: string;

    @IsOptional()
    icon?: string;

    @IsOptional()
    @IsExists(CustomerCategory, { message: 'The patent id is not valid.' })
    patent_id?: string;
}