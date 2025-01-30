import { IsNotEmpty, IsNumber } from 'class-validator';
import { IsExists } from '../../validators/exists.validator';
import CallLogs  from '../../models/call.logs';
import { CreateCallLogsDto } from '../calllog/calllogs.create.dto';

export class UpdateCallLogsDto extends CreateCallLogsDto {
    @IsNotEmpty({ message: 'The id field is required.' })
    @IsNumber()
    @IsExists(CallLogs, { message: 'The id is not valid.' })
    id!: number;

}