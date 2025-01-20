import { IsNotEmpty } from "class-validator";
import { CreateReplyDto } from "./create.reply.dto";

export class UpdateReplyDto extends CreateReplyDto {
    @IsNotEmpty({ message: 'The id field is required.' })
    id!: number;
};