import { IsNotEmpty, IsString, MaxLength, IsOptional, MinLength, IsNumber } from 'class-validator';
import { IsExists } from '../../validators/exists.validator';
import  Group  from '../../models/group';
import  CheckList  from '../../models/checklist';
import { CheckListCreateDto } from './checklists.create.dto';

export class CheckListsUpdateDto extends CheckListCreateDto{
    @IsNumber()
    @IsNotEmpty({ message: 'The id field is required' })
    @IsExists(CheckList, { message: 'The id is not valid.' })
    id!: number

}