import { Transform } from "class-transformer";
import { IsDate, IsNotEmpty, IsOptional, IsString, MaxLength } from "class-validator";

export class CreateProfileDto {
    @IsOptional()
    @IsString()
    @MaxLength(14, { message: 'Company phone must be less than 14 characters' })
    company_phone?: string;

    @IsNotEmpty({ message: 'The user id field is required' })
    user_id!: string;

    @IsOptional()
    emp_id?: number;

    @IsString()
    @MaxLength(16, { message: 'Ext must be less than 16 characters' })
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
