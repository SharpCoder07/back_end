import { IsEnum, IsNotEmpty } from "class-validator";

export class StatusChangeFieldVisitDto {
    @IsNotEmpty({ message: "Status is required" })
    @IsEnum(['in-progress', 'cancelled', 'not-available', 'meeting-done', 'lead-generated'], { message: "Status must be either 'in-progress', 'cancelled', 'not-available', 'meeting-done', or 'lead-generated'" })
    status!: 'in-progress' | 'cancelled' | 'not-available' | 'meeting-done' | 'lead-generated';
}