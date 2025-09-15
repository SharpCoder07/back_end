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
    @Transform(({ value }) => (value === '' ? null : value))
    doj?: Date | null;

    @IsOptional()
    @Transform(({ value }) => (value === '' ? null : value))
    dob?: Date;

    @IsOptional()
    @Transform(({ value }) => (value === '' ? null : value))
    dol?: Date;
}