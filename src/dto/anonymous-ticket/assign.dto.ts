import { IsNotEmpty, IsNumber } from "class-validator";

export class AssignAnonymousTicketDto {
    @IsNotEmpty({message: "Assigned to ID is required" })
    @IsNumber({}, { message: "Assigned to ID must be a number" })
    assigned_to!: number;

}