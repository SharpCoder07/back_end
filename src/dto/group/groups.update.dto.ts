import { IsNotEmpty, IsNumber } from 'class-validator';
import { IsExists } from '../../validators/exists.validator';
import  Group  from '../../models/group';
import { CreateGroupDto } from './groups.create.dto';

export class UpdateGroupDto extends CreateGroupDto {
    @IsNumber()
    @IsNotEmpty({ message: 'The ID is required' })
    @IsExists(Group, { message: 'The group id does not exist' })
    id!: number

}