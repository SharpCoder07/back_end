import { IsIn, IsNotEmpty, IsString, MaxLength } from "class-validator";

export class TaskPriorityDto {
    @IsNotEmpty({ message: 'The priority field is required.' })
    @IsString()
    @MaxLength(50, { message: 'The priority must be less than 50 characters.' })
    @IsIn(['low', 'medium', 'high', 'urgent'], { message: 'The priority must be low, medium, high, or urgent.' })
    priority!: string;
}