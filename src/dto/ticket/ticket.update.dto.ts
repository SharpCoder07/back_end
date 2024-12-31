import { IsNotEmpty, IsNumber } from "class-validator";
import { CreateTicketDto } from "./ticket.create.dto";

export class UpdateTicketDto extends CreateTicketDto {

    @IsNotEmpty({ message: 'The id field is required.' })
    @IsNumber()
    id?: number
}