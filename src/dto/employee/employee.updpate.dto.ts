import { IsNotEmpty, IsNumber } from 'class-validator';

export class UpdateEmployeeDto {
    @IsNumber()
    @IsNotEmpty({ message: 'The ID is required' })
    id?: number;
}