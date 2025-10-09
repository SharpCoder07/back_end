import { IsNotEmpty, IsNumber } from 'class-validator';
import { CreateCompanyTypeDto } from './create.company.type.dto';

export class UpdateCompanyTypeDto extends CreateCompanyTypeDto{
    @IsNumber()
    @IsNotEmpty({ message: 'The ID is required' })
    id?:number

    }