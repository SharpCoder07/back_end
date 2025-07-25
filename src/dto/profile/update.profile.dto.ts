import { Transform } from "class-transformer";
import { IsDate, IsNotEmpty, IsOptional, IsString } from "class-validator";
import { CreateProfileDto } from "./create.profile.dto";
export class UpdateProfileDto extends CreateProfileDto {
    @IsNotEmpty({ message: 'The profile id field is required.' })
    id!: number;

    @IsOptional()
    emp_id?: number;

    @IsOptional()
    @IsString()
    company_phone?: number;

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