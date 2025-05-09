import { IsEmail, IsNotEmpty, IsOptional, IsString, MinLength } from "class-validator";

export class ResetPasswordDto {
  @IsOptional()
  public email!: string;

  @IsNotEmpty()
  public token!: string;

  @IsOptional()
  public expiredAt?: Date;

  @MinLength(6)
  public password!: string;
}