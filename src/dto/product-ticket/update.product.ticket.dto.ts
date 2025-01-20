import { IsNotEmpty, IsNumber } from "class-validator"
import { CreateProductTicketDto } from "./create.product.ticket.dto"

export class UpdateProductTicketDto extends CreateProductTicketDto {
    @IsNotEmpty({ message: 'The id field is required.' })
    @IsNumber()
    id?: number
}