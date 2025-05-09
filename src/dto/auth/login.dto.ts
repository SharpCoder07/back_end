import { IsEmail, IsNotEmpty, IsString } from "class-validator";
import { BaseDto } from "../base.dto";

export class LoginDto extends BaseDto{
  @IsString()
  @IsEmail({}, { message: "Invalid email format" })
  @IsNotEmpty({ message: "Email is required" })
  public email!: string;

  @IsString()
  @IsNotEmpty()
  public password!: string;
}