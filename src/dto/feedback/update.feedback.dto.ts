import { CreateFeedbackDto } from "./create.feedback.dto";
import { IsNotEmpty, IsNumber } from "class-validator";

export class UpdateFeedbackDto extends CreateFeedbackDto{
    @IsNotEmpty({ message: 'The id field is required.' })
    @IsNumber()
    id?: number
}