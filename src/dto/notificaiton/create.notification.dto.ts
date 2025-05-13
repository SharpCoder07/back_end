import { IsBoolean, IsNotEmpty, IsOptional, IsString, MaxLength } from "class-validator";
import { IsExists } from "../../validators/exists.validator";
import User from "../../models/user";

export class CreateNotificationDto {
    @IsString()
    @IsOptional()
    @MaxLength(150)
    title!: string;

    @IsString()
    @MaxLength(255)
    @IsNotEmpty({ message: 'The message field is required.' })
    message!: string;

    @IsNotEmpty({ message: 'The user id field is required.' })
    @IsExists(User, { message: 'The user id does not exist.' })
    user_id!: number;

    @IsExists(User, { message: 'The triggered by does not exist.' })
    triggered_by!: number;

    @IsOptional()
    @IsBoolean()
    is_read?: boolean;
}