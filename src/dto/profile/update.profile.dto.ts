import { Transform, Type } from "class-transformer";
import { IsDate, IsOptional, IsString, MaxLength } from "class-validator";
import { CreateProfileDto } from "./create.profile.dto";
export class UpdateProfileDto extends CreateProfileDto {
    @IsOptional()
    @MaxLength(16, { message: 'Employee Id must be less than 16 characters' })
    emp_id?: string;

    @IsOptional()
    @MaxLength(6, { message: 'Country code must be 6 characters maximum' })
    country_code?: string;

    @IsOptional()
    @IsString()
    @MaxLength(14, { message: 'Company phone must be less than 14 characters' })
    company_phone?: string;

    @IsString()
    @IsOptional()
    ext?: string;

    @IsOptional()
    @IsDate()
    @Type(() => Date)
    @Transform(({ value }) => {
        const date = new Date(value)
        date instanceof Date && !isNaN(date.getTime()) ? date : null
        return date;
    })
    doj?: Date;

    @IsOptional()
    @IsDate()
    @Type(() => Date)
    @Transform(({ value }) => {
        const date = new Date(value)
        date instanceof Date && !isNaN(date.getTime()) ? date : null
        return date;
    })
    dob?: Date;

    @IsOptional()
    @IsDate()
    @Type(() => Date)
    @Transform(({ value }) => {
        const date = new Date(value)
        date instanceof Date && !isNaN(date.getTime()) ? date : null
        return date;
    })
    dol?: Date;
}