import { IsNotEmpty, IsNumber } from 'class-validator';
import { CreateSourceDto } from './create.source.dto';

export class UpdateSourceDto extends CreateSourceDto{
    @IsNumber()
    @IsNotEmpty({ message: 'The ID is required' })
    id?:number

    }