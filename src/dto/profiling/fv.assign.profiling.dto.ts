import { IsNotEmpty } from "class-validator";

export class FvAssignProfilingDto {
    @IsNotEmpty({ message: 'The user id field is required.' })
    fv_assigned_to!: number
}