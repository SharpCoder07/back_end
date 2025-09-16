import { IsNotEmpty } from "class-validator";

export class LeadFieldVisitDto {
    @IsNotEmpty({ message: 'The fv_assigned_to field is required.' })
    fv_assigned_to!: number;
}