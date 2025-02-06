import { IsNotEmpty, IsNumber } from 'class-validator';
import { CreateEmployeeDto } from './employee.create.dto';

export class UpdateEmployeeDto extends CreateEmployeeDto{
    @IsNumber()
    @IsNotEmpty({ message: 'The ID is required' })
    id?: number;
}