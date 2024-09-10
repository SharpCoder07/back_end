import { IsNotEmpty, IsString, MaxLength, IsNumber } from "class-validator";

export class UpdateShippingDto {
    @IsNumber()
    @IsNotEmpty()
    id: number;

    @IsNumber()
    @IsNotEmpty()
    company_id: number;

    @IsString()
    @IsNotEmpty()
    @MaxLength(255)
    address: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    city: string;
    
    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    state: string;
    
    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    country: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(6)
    zipcode: string;
}