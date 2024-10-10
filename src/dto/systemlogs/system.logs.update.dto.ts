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

    @IsNotEmpty({ message: 'The action field is required.' })
    @IsString()
    @MaxLength(60, { message: 'The action must be less than 60 characters.' })
    action?: string;

    @IsNotEmpty({ message: 'The user_agent field is required.' })
    @IsString()
    @MaxLength(255, { message: 'The user agent must be less than 255 characters.' })
    user_agent?: string;

    @IsNotEmpty({ message: 'The ip field is required.' })
    @IsString()
    @IsIP()
    @MaxLength(40, { message: 'The ip must be less than 40 characters.' })
    ip_address!: string;
}