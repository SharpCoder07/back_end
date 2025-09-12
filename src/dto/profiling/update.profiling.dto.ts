import { CreateProfilingDto } from "./create.profiling.dto";
import { IsNotEmpty, IsNumber, Min } from "class-validator";

export class UpdateProfilingDto extends CreateProfilingDto {
    @IsNumber()
    @Min(1, { message: 'ID must be a positive number' })
    @IsNotEmpty({ message: 'The id field is required.' })
    id?: number;
}