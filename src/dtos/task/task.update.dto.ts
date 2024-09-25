import { IsNotEmpty, IsOptional, IsString, MaxLength, IsIn, IsNumber, IsDate, Matches } from 'class-validator';
import { IsEntityExists } from '../../validators/validate-entity-exists.helper';
import { Company } from '../../models/company';
import { Type } from 'class-transformer';
import 'reflect-metadata';


export class UpdateTaskDto {
  @IsNotEmpty({ message: 'The id field is required.' })
  @IsNumber()
  id:number

  @IsNotEmpty({ message: 'The subject field is required.' })
  @IsString()
  @MaxLength(150, { message: 'The subject must be less than 150 characters.' })
  subject: string;

  @IsString()
  @IsOptional()
  @MaxLength(255, { message: 'The description must be less than 255 characters.' })
  description: string;

  @IsOptional()
  @IsString()
  @MaxLength(50, { message: 'The status must be less than 50 characters.' })
  @IsIn(['not_started', 'in_progress', 'testing', 'awaiting_feedback', 'completed', 'canceled', 'on_hold'], { 
    message: 'The status must be not_started, in_progress, testing, awaiting_feedback, completed, canceled or on_hold.' 
  })
  status: string;

  @IsOptional()
  @IsString()
  @MaxLength(50, { message: 'The priority must be less than 50 characters.' })
  @IsIn(['low', 'medium', 'high', 'urgent'], { message: 'The priority must be low, medium, high, or urgent.' })
  priority: string;

  @IsOptional()
  @IsString()
  @MaxLength(50, { message: 'The type must be less than 50 characters.' })
  @IsIn(['public', 'billable'], { message: 'The type must be public or billable.' })
  type: string;

  @IsOptional()
  @IsNumber()
  @IsEntityExists(Company, { message: 'Company ID is not valid.' })
  company_id: number;

  @IsOptional()
  @IsNumber({}, { each: true })
  assignees: number[];

  @IsOptional()
  @IsString({ each: true })
  tags: string[];

  @IsOptional()
  @IsString()
  @MaxLength(50, { message: 'The related to field must be less than 50 characters.' })
  related_to: string;

  @IsNotEmpty({ message: 'The start date field is required.' })
  @IsDate()
  @Type(() => Date)
  start_date: Date;

  @IsOptional()
  @IsDate()
  @Type(() => Date)
  due_date: Date;

  @IsOptional()
  @IsString()
  @MaxLength(255, { message: 'The attachment must be less than 255 characters.' })
  attachment: string;
}
