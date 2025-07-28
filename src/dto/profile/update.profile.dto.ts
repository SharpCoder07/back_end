import { Transform } from "class-transformer";
import { IsDate, IsOptional, IsString, MaxLength } from "class-validator";
import { CreateProfileDto } from "./create.profile.dto";
export class UpdateProfileDto extends CreateProfileDto {
    @IsOptional()
    emp_id?: number;

    @IsOptional()
    @IsString()
    @MaxLength(14, { message: 'Company phone must be less than 14 characters' })
    company_phone?: string;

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