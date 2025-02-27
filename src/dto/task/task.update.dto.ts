import { IsNotEmpty, IsNumber } from 'class-validator';
import 'reflect-metadata';
import { CreateTaskDto } from './task.create.dto';


export class UpdateTaskDto extends CreateTaskDto {
  @IsNotEmpty({ message: 'The id field is required.' })
  @IsNumber()
  id?:number

 
}
