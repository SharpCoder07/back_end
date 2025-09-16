import { IsIn, IsNotEmpty, IsOptional, IsString, MaxLength } from "class-validator";
import { IsExists } from "../../validators/exists.validator";
import { Transform } from "class-transformer";
import { MODULES } from "../../utils/enum.data";
import CustomCategory from "../../models/custom.category";

export class CreateCustomCategoryDto {
    @IsNotEmpty({ message: 'The name field is required.' })
    @MaxLength(100, { message: 'The name must be at most 100 characters long.' })
    @IsString()
    name!: string;

    @IsOptional()
    @Transform(({ value }) =>
        value === null || value === undefined || value === '' || value === 'null'
            ? undefined
            : value
    )
    icon?: string;

    @IsOptional()
    @Transform(({ value }) =>
        value === null || value === undefined || value === '' || isNaN(Number(value))
            ? undefined
            : Number(value)
    )
    @IsExists(CustomCategory, { message: 'The parent id is not valid.' })
    parent_id?: number;


    @IsNotEmpty({ message: 'The type field is required.' })
    @MaxLength(60, { message: 'The type must be at most 50 characters long.' })
    @IsString()
    @IsIn(MODULES, { message: `The type must be one of the following: ${MODULES.join(', ')}` })
    type!: string
}