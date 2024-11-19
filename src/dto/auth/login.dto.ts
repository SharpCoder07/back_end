import { IsNotEmpty, IsString } from "class-validator";
import { BaseDto } from "../base.dto";

export class LoginDto extends BaseDto{
  @IsString()
  @IsNotEmpty()
  public email!: string;

  @IsString()
  @IsNotEmpty()
  public password!: string;
}