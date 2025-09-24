import { IsIn, IsNotEmpty, IsString, MaxLength } from "class-validator";

export class TaskStatusDto {
    @IsNotEmpty({ message: 'The status field is required.' })
    @IsString()
    @MaxLength(50, { message: 'The status must be less than 50 characters.' })
    @IsIn(['not_started', 'in_progress', 'testing', 'awaiting_feedback', 'completed', 'canceled', 'on_hold'], {
        message: 'The status must be not_started, in_progress, testing, awaiting_feedback, completed, canceled or on_hold.'
    })
    status!: string;
}