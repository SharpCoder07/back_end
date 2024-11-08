import { MaxLength, IsNotEmpty, IsString, IsOptional, IsIP, IsNumber } from "class-validator";
import { IsEntityExists } from "../../validators/validate-entity-exists.helper";
import  User  from "../../models/user";
import  SystemLogs  from "../../models/system.logs";

export class UpdateSystemLogsDto {
    @IsNotEmpty({ message: 'The id field is required.' })
    @IsNumber()
    @IsEntityExists(SystemLogs, { message: 'The id is not valid.' })
    id!: number;

    @IsNotEmpty({ message: 'The action by field is required.' })
    @IsNumber()
    @IsEntityExists(User, { message: 'The action by id is not valid.' })
    actioned_by!: number;

    @IsNotEmpty({ message: 'The data field is required.' })
    @IsString()
    data!: string;

    @IsNotEmpty({ message: 'The type field is required.' })
    @IsString()
    @MaxLength(40, { message: 'The type must be less than 40 characters.' })
    type!: string;

    @IsOptional()
    @IsNumber()
    type_id?: number;

    @IsNotEmpty({ message: 'The action field is required.' })
    @IsString()
    @MaxLength(60, { message: 'The action must be less than 60 characters.' })
    action?: string;

    @IsOptional()
    @IsString()
    @MaxLength(255, { message: 'The message must be less than 255 characters.' })
    message?: string;
}