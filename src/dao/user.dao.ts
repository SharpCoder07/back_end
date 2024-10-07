import { Expose, Exclude } from "class-transformer";
import { STATUS } from "../utils/enum.data";

export class UserDao{
 @Expose()
  id!: number | string;

  @Expose()
  name!: string;

  @Expose()
  email!: string;

  @Expose()
  phone!: string;

  @Expose()
  company_id!: number | string;

  @Expose()
  status!: STATUS;

  @Expose()
  is_verified!: boolean;

  @Exclude()
  verifiedAt!: Date;

  @Exclude()
  password!: string;

  @Exclude()
  otp!: string;

  @Exclude()
  remember_token!: string;

  @Exclude()
  verification_code!: string;
}