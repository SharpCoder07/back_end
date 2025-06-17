import { Type } from "class-transformer";
import { IsDate, IsIn, IsNotEmpty, ValidateIf } from "class-validator";

export class LeadExportDto {
    @IsNotEmpty({ message: 'The start date field is required.' })
    @Type(() => Date)    
    @IsDate({ message: 'The start date must be a valid date.' })
    start_date!: Date

    @IsNotEmpty({ message: 'The end date field is required.' })
    @Type(() => Date)
    @IsDate({ message: 'The end date must be a valid date.' })
    @ValidateIf((o) => o.start_date && o.end_date)
    end_date!: Date

    @IsNotEmpty({ message: 'The type field is required.' })
    @IsIn(['csv', 'xlsx', 'json', 'pdf'], { message: 'The type must be csv, json, pdf or xlsx.' })
    type!: string
}