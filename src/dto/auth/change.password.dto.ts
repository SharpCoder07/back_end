import { IsEmail, IsNotEmpty, IsOptional, IsString, MinLength } from "class-validator";

export class ChangePasswordDto {
  @IsOptional()
  public old_password?: string;

  @MinLength(6)
  @IsString()
  @IsNotEmpty()
  public password!: string;
}