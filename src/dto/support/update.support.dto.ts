import { IsNotEmpty, IsNumber } from "class-validator"
import { CreateSupportDto } from "./create.support.dto"

export class UpdateSupportDto extends CreateSupportDto {
    @IsNotEmpty({ message: 'The id field is required.' })
    @IsNumber()
    id?: number
}