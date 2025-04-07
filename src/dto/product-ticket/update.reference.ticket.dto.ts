import { IsOptional, IsString, MaxLength } from 'class-validator';
export class UpdateReferenceTicketDto {
    @IsOptional()
    @IsString()
    @MaxLength(60, { message: 'The reference ticket must be at most 60 characters long' })
    reference_ticket!: string;
}