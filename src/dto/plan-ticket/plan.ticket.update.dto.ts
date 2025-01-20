import { IsNotEmpty, IsNumber } from "class-validator";
import { CreatePlanTicketDto } from "./plan.ticket.create.dto";

export class UpdatePlanTicketDto extends CreatePlanTicketDto {

    @IsNotEmpty({ message: 'The id field is required.' })
    @IsNumber()
    id?: number
}