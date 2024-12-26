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

    @IsNumber()
    @IsNotEmpty({ message: 'The group id field is required' })
    @IsExists(Group, { message: 'The group id does not exist' })
    group_id!: number

    @IsString()
    @IsOptional()
    @MaxLength(20, { message: 'The name must be at most 20 characters long' })
    label!: string

    @IsString()
    @IsNotEmpty({ message: 'The name field is required' })
    @MinLength(2, { message: 'The name must be at least 2 characters long' })
    @MaxLength(60, { message: 'The name must be at most 60 characters long' })
    name?: string

    @IsString()
    @IsOptional()
    @MaxLength(255, { message: 'The description must be at most 255 characters long' })
    description?: string
}