import { IsNotEmpty, IsNumber } from 'class-validator';
import { DesignationCreateDto } from './designation.create.dto';

export class DesignationUpdateDto extends DesignationCreateDto{
    @IsNumber()
    @IsNotEmpty({ message: 'The ID is required' })
    id?:number

    }