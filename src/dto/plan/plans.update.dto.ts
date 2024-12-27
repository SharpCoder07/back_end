import { IsNotEmpty, IsNumber } from 'class-validator';
import { IsExists } from '../../validators/exists.validator';
import  Plan  from '../../models/plan';
import { CreatePlansDto } from './plans.create.dto';

export class UpdatePlansDto extends CreatePlansDto{
    @IsNumber()
    @IsNotEmpty({ message: 'The ID is required' })
    @IsExists(Plan, { message: 'The plan id does not exist' })
    id!: number

}