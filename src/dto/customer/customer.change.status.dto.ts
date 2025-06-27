import { IsEnum, IsNotEmpty, IsString } from "class-validator";

export class CustomerChangeStatusDto {
    @IsNotEmpty({message: "Status is required." })
    @IsEnum(['active','inactive', 'blacklisted'], { message: "Status must be one of the following: active, inactive, blacklisted." })
    @IsString()
    status!: string;
}