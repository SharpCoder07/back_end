import { MaxLength, IsNotEmpty, IsString, IsOptional, IsIP, IsNumber } from "class-validator";
import { IsExists } from "../../validators/exists.validator";
import  User  from "../../models/user";

export class CreateSystemLogsDto {

    @IsNotEmpty({ message: 'The action by field is required.' })
    @IsNumber()
    @IsExists(User, { message: 'The action by id is not valid.' })
    actioned_by!: number;

    @IsNotEmpty({ message: 'The data field is required.' })
    data!: string;

    @IsNotEmpty({ message: 'The type field is required.' })
    @IsString()
    @MaxLength(40, { message: 'The type must be less than 40 characters.' })
    type!: string;

    @IsOptional()
    @IsNumber()
    type_id?: number;

    @IsString()
    @IsOptional()
    @MaxLength(50, { message: 'The parent type must be less than 50 characters.' })
    parent_type!: string;

    @IsOptional()
    @IsNumber()
    parent_id?: number;

    @IsNotEmpty({ message: 'The action field is required.' })
    @IsString()
    @MaxLength(60, { message: 'The action must be less than 60 characters.' })
    action?: string;

    @IsOptional()
    @IsString()
    @MaxLength(255, { message: 'The message must be less than 255 characters.' })
    message?: string;
}