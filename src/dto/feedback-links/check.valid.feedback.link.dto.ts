import { IsNotEmpty, IsString } from "class-validator";
export class CheckValidLinkDto {

    @IsNotEmpty({ message: 'Please enter the link' })
    @IsString({ message: 'Please enter the valid link' })
    link!: string

    @IsNotEmpty({ message: 'Please enter the product id' })
    product_id!: number
}