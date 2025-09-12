import { IsIn, IsNotEmpty, IsString } from "class-validator";

export class ChangeProfilingStatusDto {
    @IsNotEmpty({ message: 'The status field is required.' })
    @IsString()
    @IsIn(['pending', 'verified', 'unverified', 'convert'], { message: 'The status must be pending, verified, convert or unverified.' })
    status?: string;
}