import { IsNotEmpty, IsNumber } from "class-validator";
import { CreateSubscriptionTicketDto } from "./subscription.ticket.create.dto";

export class UpdateSubscriptionTicketDto extends CreateSubscriptionTicketDto {

    @IsNotEmpty({ message: 'The id field is required.' })
    @IsNumber()
    id?: number
}