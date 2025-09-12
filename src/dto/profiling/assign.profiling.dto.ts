import { ArrayNotEmpty, IsArray, IsInt } from "class-validator";

export class AssignProfilingDto {
    @ArrayNotEmpty({ message: 'The assigned_to field is required.' })
    @IsArray()
    @IsInt({ each: true, message: 'The assigned_to field must be an array of integers.' })
    assigned_to!: number[];
}