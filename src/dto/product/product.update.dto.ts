import { IsNotEmpty, IsNumber } from "class-validator";
import { CreateProductDto } from "./product.create.dto";

export class UpdateProductDto  extends CreateProductDto{
    @IsNumber()
    @IsNotEmpty({ message: "The id field is required"})
    id!:number

}