import { IsNotEmpty, IsNumber } from 'class-validator';
import 'reflect-metadata';
import { CreateTaskDto } from './task.create.dto';


export class UpdateTaskDto extends CreateTaskDto {
    @IsNumber()
    @IsNotEmpty({message:"id is required"})
    id!:number
}
