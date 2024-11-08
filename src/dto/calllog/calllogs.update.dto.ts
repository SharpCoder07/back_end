import { IsNotEmpty, IsNumber, IsString, MaxLength, IsIn, IsOptional } from 'class-validator';
import { IsEntityExists } from '../../validators/validate-entity-exists.helper';
import CallLogs  from '../../models/call.logs';
import User  from '../../models/user';

export class UpdateCallLogsDto {
    @IsNotEmpty({ message: 'The id field is required.' })
    @IsNumber()
    @IsEntityExists(CallLogs, { message: 'The id is not valid.' })
    id!: number;

    @IsNotEmpty({ message: 'The type field is required.' })
    @IsString()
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
    @IsIn(['positive', 'negative'], { message: 'The feedback type must be positive or negative.' })
    feedback_type!: string;

    @IsString()
    @IsOptional()
    @IsIn(['interested', 'price_issue', 'compliance_issue', 'not_interested'], { message: 'The response must be interested, price_issue, compliance_issue or not_interested.' })
    response!: string;

    @IsString()
    @IsOptional()
    remarks!: string;

    @IsString()
    @IsOptional()
    rescheduled_at!: Date;

    @IsNumber()
    @IsOptional()
    @IsEntityExists(User, { message: 'The called by field is not valid.' })
    called_by!:number
}