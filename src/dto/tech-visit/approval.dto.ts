import { IsBoolean, IsNotEmpty } from "class-validator";

export class ApprovalDto {
    @IsNotEmpty({ message: 'The is approved field is required.' })
    @IsBoolean({ message: 'The is approved must be a boolean.' })
    is_approved!: boolean
}