import { IsNotEmpty, IsOptional, IsString, MinLength, MaxLength } from 'class-validator';
import { IsEntityExists } from '../../validators/validate-entity-exists.helper';
import { Module } from '../../models/module';

export class ModuleCreateDto {
    @IsNotEmpty({ message: 'The name is required' })
    @MinLength(2, { message: 'The name must be at least 2 characters long' })
    @MaxLength(50, { message: 'The name must be at most 50 characters long' })
    name?: string;

    @IsOptional()
    @IsEntityExists(Module, { message: 'Module id is not valid.' })
    parent_id?: number;
}