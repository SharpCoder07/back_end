import { IsString, IsIn, IsOptional } from "class-validator";

export class ChangeStatusPriorityDto {
    @IsString()
    @IsOptional()
    @IsIn(['open', 'closed', 'disputed', 'reopened', 'observation', 'archive', 'in-progress', 'escalated-to-oem'], { message: 'The status must be correct one.' })
    status!: string;

    @IsString()
    @IsOptional()
    @IsIn(['high', 'medium', 'low', 'urgent'], { message: 'The priority must be high, medium, low or urgent.' })
    priority!: string;

}
