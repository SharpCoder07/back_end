import { IsExists } from "../../validators/exists.validator";
import { IsBoolean, IsIn, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength } from "class-validator";
import Category from "../../models/category";
import Product from "../../models/product";
import { IsUnique } from "../../validators/unique.validator";

export class CreateProductDto {
    @IsNotEmpty({message: "The name field is required"})
    @IsString()
    @MaxLength(255, { message: "The name must be at most 255 characters long "})
    name!:string

    @IsNumber()
    @IsNotEmpty({ message: "The category field is required"})
    @IsExists(Category, { message: "The category id is not valid"})
    category_id!:number

    @IsString()
    @IsIn(['service', 'goods'], { message: "The type must be service or goods"})
    @IsNotEmpty({ message: "The type field is required"})
    type!:string

    @IsNotEmpty({ message: "The quantity field is required "})
    quantity!:number

    @IsString()
    @MaxLength(255, { message: "The sku must be 255 characters long" })
    @IsNotEmpty({ message: "The sku field is required" })
    @IsUnique(Product, "sku", 'id', { message: "The sku must be unique"})
    sku!:string

    @IsString()
    @IsNotEmpty({ message: "The identification code field is required"})
    @MaxLength(40, { message: "The identification code field must be 40 characters long" })
    identification_code!:string

    @IsOptional()
    @IsString()
    @MaxLength(10, { message: "The display price must be 10 characters long" })
    display_price!:string

    @IsOptional()
    @IsString()
    @MaxLength(10, { message: "The selling price must be 10 characters long" })
    selling_price!:string

    @IsOptional()
    image!:string

    @IsOptional()
    @IsString()
    @MaxLength(10, { message: "The weight must be 10 characters long." })
    weight!:string

    @IsOptional()
    @IsString()
    @MaxLength(255, { message: "The descrption must be 255 characters long." })
    description!:string

    @IsOptional()
    @IsString({ each: true })
    tags!:string[]

    @IsOptional()
    @IsBoolean()
    in_stock!:boolean

    @IsNotEmpty({ message: "The status field is required" })
    @IsString()
    @IsIn(['drafted', 'published'], { message: "The status must be drafted or published" })
    status!:string

}