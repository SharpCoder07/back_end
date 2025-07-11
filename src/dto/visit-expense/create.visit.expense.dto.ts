import { IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, MaxLength } from "class-validator";

export class CreateVisitExpenseDto {
    @IsNotEmpty({ message: 'The type id field is required.' })
    @IsInt({ message: 'The visit id must be an integer.' })
    type_id!: number;

    @IsNotEmpty({ message: 'The type id field is required.' })
    @IsString({ message: 'The type must be a string.' })
    @IsEnum(['fieldVisit', 'techVisit'], { message: 'The type must be one of: fieldVisit, techVisit' })
    type!: string;

    @IsNotEmpty({ message: 'The travelled by field is required.' })
    @IsString({ message: 'The  travelled by must be a string.' })
    @MaxLength(150, { message: 'The  travelled by must be at most 150 characters long.' })
    travelled_by!: string;

    @IsNotEmpty({ message: 'The amount field is required.' })
    @IsString({ message: 'The amount must be a string.' })
    @MaxLength(10, { message: 'The amount must be at most 10 characters long.' })
    amount!: string;

    @IsOptional()
    @IsString({ message: 'The bill image must be a string.' })
    @MaxLength(255, { message: 'The bill image must be at most 255 characters long.' })
    bill_image?: string;

    @IsOptional()
    is_approved!: boolean;
}