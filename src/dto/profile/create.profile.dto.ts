import { Transform } from "class-transformer";
import { IsDate, IsOptional, IsString } from "class-validator";

export class CreateProfileDto {
    @IsOptional()
    @IsString()
    company_phone?: number;

    @IsOptional()
    emp_id?: number;

    @IsString()
    ext?: string;

    @IsOptional()
    @IsDate()
    @Transform(({ value }) => value ? new Date(value) : undefined)
    doj?: Date;

    @IsOptional()
    @IsDate()
    @Transform(({ value }) => value ? new Date(value) : undefined)
    dob?: Date;

    @IsOptional()
    @IsDate()
    @Transform(({ value }) => value ? new Date(value) : undefined)
    dol?: Date;
}
