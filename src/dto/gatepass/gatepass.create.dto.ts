import { IsNotEmpty, IsOptional, IsString, IsDateString, IsEnum, MaxLength } from 'class-validator';
import { GatePassStatus } from '../../utils/enum.data';

export class GatepassCreateDto {
    @IsNotEmpty()
    @IsString()
    @MaxLength(50)
    document_no!: string;
  
    @IsNotEmpty()
    @IsDateString()
    effective_date!: string;
  
    @IsNotEmpty()
    @IsString()
    @MaxLength(50)
    gp_no!: string;
  
    @IsOptional()
    @IsString()
    @MaxLength(100)
    customer_name?: string;
  
    @IsOptional()
    @IsString()
    @MaxLength(100)
    company_name?: string;
  
    @IsOptional()
    @IsString()
    purpose?: string;
  
    @IsNotEmpty()
    @IsString()
    @MaxLength(100)
    requested_by!: string;
  
    @IsNotEmpty()
    @IsDateString()
    requested_date!: string;
  
    @IsOptional()
    @IsString()
    @MaxLength(100)
    approved_by?: string;
  
    @IsOptional()
    @IsDateString()
    approved_date?: string;
  
    @IsOptional()
    @IsString()
    @MaxLength(100)
    released_by?: string;
  
    @IsOptional()
    @IsDateString()
    released_date?: string;
  
    @IsOptional()
    @IsString()
    @MaxLength(100)
    checked_by?: string;
  
    @IsOptional()
    @IsDateString()
    checked_date?: string;
  
    @IsEnum(GatePassStatus)
    status!: GatePassStatus;
}