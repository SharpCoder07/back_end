import { IsNotEmpty, IsString, MaxLength, IsOptional, MinLength, IsNumber } from 'class-validator';
import { IsExists } from '../../validators/exists.validator';
import  Group  from '../../models/group';

export class CheckListCreateDto {
    @IsNotEmpty({ message: 'The group id field is required' })
    @IsExists(Group, { message: 'The group id does not exist' })
    group_id!: number

    @IsString()
    @IsOptional()
    @MaxLength(100, { message: 'The name must be at most 100 characters long' })
    label!: string

    @IsString()
    @IsNotEmpty({ message: 'The name field is required' })
    @MinLength(2, { message: 'The name must be at least 2 characters long' })
    @MaxLength(100, { message: 'The name must be at most 100 characters long' })
    name?: string

    @IsString()
    @IsOptional()
    @MaxLength(255, { message: 'The description must be at most 255 characters long' })
    description?: string
}