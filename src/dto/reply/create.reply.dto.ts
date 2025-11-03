import { IsNotEmpty, IsString, MaxLength, IsIn } from "class-validator"

export class CreateReplyDto {
    @IsNotEmpty({ message: 'The ticket type field is required.' })
    @IsString()
    @IsIn(['product', 'subscription', 'anonymous'], { message: 'The ticket type must be product, anonymous or subscription.' })
    ticket_type!: string

    @IsNotEmpty({ message: 'The ticket id field is required.' })
    ticket_id!: number

    @IsNotEmpty({ message: 'The replier type field is required.' })
    @IsString()
    @MaxLength(10, { message: 'The replier type must be at most 10 characters long.' })
    replier_type!: string

    @IsNotEmpty({ message: 'The replier id field is required.' })
    replier_id!: number

    @IsNotEmpty({ message: 'The reply field is required.' })
    @IsString()
    @MaxLength(1000, { message: 'The reply must be at most 255 characters long.' })
    reply!: string
}