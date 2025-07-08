import { IsDate, IsEnum, IsNotEmpty, IsOptional, IsString, MaxLength } from "class-validator";
import { IsExists } from "../../validators/exists.validator";
import { ProductTicket } from "../../models/product.ticket";
import { Transform } from "class-transformer";

export class CreateTechVisitDto {
    @IsNotEmpty({ message: 'The ticket id field is required.' })
    @MaxLength(15, { message: 'The ticket id must be less than 15 characters.' })
    @IsString({ message: 'The ticket id must be a string.' })
    ticket_id!: string;

    @IsNotEmpty({ message: 'The type id field is required.' })
    type_id!: string;

    @IsNotEmpty({ message: 'The type field is required.' })
    @MaxLength(50, { message: 'The type must be less than 15 characters.' })
    @IsString({ message: 'The type must be a string.' })
    @IsEnum(['product_ticket', 'subscription_ticket', 'anonymous_ticket'], { message: 'The type must be one of the following: product ticket, subscription ticket, anonymous ticket.' })
    type!: string;

    @IsNotEmpty({ message: 'The visited at field is required.' })
    @IsDate({ message: 'The visited at must be a date.' })
    @Transform(({ value }) => new Date(value), { toClassOnly: true })
    visited_at!: Date;

    @IsNotEmpty({ message: 'The remark field is required.' })
    @MaxLength(255, { message: 'The remark must be less than 255 characters.' })
    @IsString({ message: 'The remark must be a string.' })
    remark!: string;

    @IsNotEmpty({ message: 'The destination field is required.' })
    @MaxLength(255, { message: 'The destination must be less than 255 characters.' })
    @IsString({ message: 'The destination must be a string.' })
    @Transform(({ value }) => value === '' ? undefined : value)
    destination!: string;

    @IsOptional()
    approved_by!: string;
}