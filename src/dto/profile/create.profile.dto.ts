import { Transform, Type } from "class-transformer";
import { IsDate, IsNotEmpty, IsOptional, IsString, MaxLength } from "class-validator";

export class CreateProfileDto {
    @IsOptional()
    @IsString()
    @MaxLength(14, { message: 'Company phone must be less than 14 characters' })
    company_phone?: string;

    @IsOptional()
    @MaxLength(6, { message: 'Country code must be 6 characters maximum' })
    country_code?: string;

    @IsNotEmpty({ message: 'The user id field is required' })
    user_id!: string;

    @IsOptional()
    @MaxLength(16, { message: 'Employee Id must be less than 16 characters' })
    emp_id?: string;

    @IsString()
    @IsOptional()
    @MaxLength(16, { message: 'Ext must be less than 16 characters' })
    ext?: string;

    @IsOptional()
    @Transform(({ value }) => (value === '' ? null : value))
    doj?: Date | null;

    @IsOptional()
    @Transform(({ value }) => (value === '' ? null : value))
    dob?: Date | null;

    @IsOptional()
    @Transform(({ value }) => (value === '' ? null : value))
    dol?: Date;
}
