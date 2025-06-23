import { IsNotEmpty, IsNumber, IsString, MaxLength, IsIn, IsOptional, IsDate, ValidateIf } from 'class-validator';
import { IsExists } from '../../validators/exists.validator';
import User from '../../models/user';
import { MODULES } from '../../utils/enum.data';
import { Transform, Type } from 'class-transformer';

export class CreateCallLogsDto {
    @IsNotEmpty({ message: 'The type field is required.' })
    @IsString()
    @IsIn(MODULES, { message: `The type must be one of the following: ${MODULES.join(', ')}` })
    @MaxLength(40, { message: 'The name must be less than 40 characters.' })
    type!: string;

    @IsNotEmpty({ message: 'The type id field is required.' })
    @IsNumber()
    type_id!: number;

    @IsNotEmpty({ message: 'The status field is required.' })
    @IsString()
    @IsIn(['connected', 'disconnected', 'not_reachable', 'invalid_no'], { message: 'The status must be connected, disconnected, not_reachable or invalid_no.' })
    status!: string;

    @IsString()
    @IsOptional()
    @Transform(({ value }) => value === '?' ? null : value)
    @IsIn(['positive', 'negative'], { message: 'The feedback type must be positive or negative.' })
    feedback_type!: string;

    @IsString()
    @IsOptional()
    @Transform(({ value }) => {
        if (value === '?' || value === '') return null;
        return value;
    })
    @ValidateIf((obj) => obj.feedback_type === 'negative')
    @IsIn(['interested', 'price_issue', 'compliance_issue', 'not_interested'], { message: 'The response must be interested, price_issue, compliance_issue or not_interested.' })
    response!: string;

    @IsString()
    @IsOptional()
    remarks!: string;

    @IsOptional()
    rescheduled_at!: string;

    @IsNumber()
    @IsOptional()
    @IsExists(User, { message: 'The called by field is not valid.' })
    called_by!: number
}