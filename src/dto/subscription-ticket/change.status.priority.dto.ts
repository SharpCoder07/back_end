import { IsString, IsIn, IsOptional } from "class-validator";

export class ChangeStatusPriorityDto {
    @IsString()
    @IsOptional()
    @IsIn(['open', 'closed', 'disputed', 'reopened', 'observation', 'archive'], { message: 'The status must be open, closed, disputed or reopened.' })
    status!: string;

    @IsString()
    @IsOptional()
    @IsIn(['high', 'medium', 'low', 'urgent'], { message: 'The priority must be high, medium, low or urgent.' })
    priority!: string;

}
