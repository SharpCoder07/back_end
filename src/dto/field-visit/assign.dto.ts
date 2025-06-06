import { IsNotEmpty, IsNumber, IsArray } from "class-validator";

export class AssignDto {
    @IsNotEmpty({ message: "Assigned to ID is required" })
    @IsNumber({}, { message: "Assigned to ID must be a number" })
    id!: number

    @IsNotEmpty({ message: "Assigned by ID is required" })
    @IsArray({ message: "Assigned by ID must be an array" })
    field_visit_ids!: string[]
}