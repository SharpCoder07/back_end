import { IsNotEmpty, IsOptional, IsString, MaxLength } from "class-validator";
import { IsExists } from "../../validators/exists.validator";
import CustomerCategory from "../../models/customer.category";
import { Transform } from "class-transformer";

export class CreateCustomerCategoryDto {
    @IsNotEmpty({ message: 'The name field is required.' })
    @MaxLength(100, { message: 'The name must be at most 100 characters long.' })
    @IsString()
    name!: string;

    @IsOptional()
    icon?: string;

    @IsOptional()
    @Transform(({ value }) => (value ? undefined : null))
    @IsExists(CustomerCategory, { message: 'The parent id is not valid.' })
    parent_id?: string;
}