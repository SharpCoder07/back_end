import { IsNotEmpty,  IsNumber, Min } from "class-validator";
import { CreateLeadDto } from "./lead.create.dto";

export class UpdateLeadDto extends CreateLeadDto {
    @IsNumber()
    @Min(1, { message: 'ID must be a positive number' })
    @IsNotEmpty({ message: 'The id field is required.' })
    id?: number;
}
