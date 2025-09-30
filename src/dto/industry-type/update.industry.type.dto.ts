import { IsNotEmpty, IsNumber } from 'class-validator';
import { CreateIndustryTypeDto } from './create.industry.type.dto';

export class UpdateIndustryTypeDto extends CreateIndustryTypeDto{
    @IsNumber()
    @IsNotEmpty({ message: 'The ID is required' })
    id?:number

    }