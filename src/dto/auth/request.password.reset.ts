import { IsEmail, IsNotEmpty, IsString } from "class-validator";

export class RequestPasswordResetDto {
  @IsString()
  @IsEmail({}, { message: "Invalid email format" })
  @IsNotEmpty({ message: "Email is required" })
  public email!: string;
}