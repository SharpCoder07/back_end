import { IsNotEmpty, IsOptional, IsString, MaxLength, IsNumber, isNotEmpty  } from "class-validator";

export class CreateShippingDto {
    @IsNumber()
    @IsOptional()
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