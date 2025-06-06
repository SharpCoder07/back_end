import { IsEnum, IsNotEmpty, IsOptional, IsString, MaxLength } from "class-validator";
import { STATUS, TYPE } from "../../utils/enum.data";
import { Expose, Transform } from "class-transformer";

export class CreateCategoryDto {
    @IsNotEmpty({ message: 'The name field is required.' })
    @IsString({ message: 'The name must be a string.' })
    @MaxLength(50, { message: 'The name must be at most 50 characters long' })
    name!: string

    @IsString({ message: 'The slug must be a string.' })
    @IsOptional()
    @MaxLength(60, { message: 'The slug must be at most 60 characters long' })
    slug!: string

    @IsEnum(TYPE)
    @IsOptional()
    @Expose()
    @Transform(({ value }) => value ?? TYPE.REGULAR)
    type?: TYPE = TYPE.REGULAR;

    @IsOptional()
    @MaxLength(200, { message: 'The image must be at most 200 characters long' })
    image!: string

    @IsString({ message: 'The description must be a string.' })
    @IsOptional()
    @MaxLength(255, { message: 'The description must be at most 255 characters long' })
    description!: string

    @IsEnum(STATUS)
    @IsOptional()
    @Expose()
    @Transform(({ value }) => value ?? STATUS.INACTIVE)
    status?: STATUS = STATUS.INACTIVE;
}