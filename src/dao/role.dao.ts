import { Expose } from "class-transformer";

export class RoleDao{
 @Expose()
  id!: number | string;

  @Expose()
  label!: string;

  @Expose()
  name!: string;
}