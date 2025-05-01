import { AnonymousTicket } from "../../models/anonymous.ticket";
import { IsExists } from "../../validators/exists.validator";

export class UpdateAnonymousTicketDto {
    @IsExists(AnonymousTicket, { message: 'The anonymous ticket id does not exist' })
    id!: number
}