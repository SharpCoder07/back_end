import { BaseDto } from "../base.dto";
import { CreatePermissionDto } from "./create.permission.dto";

export class UpdatePermissionDto extends BaseDto implements Partial<CreatePermissionDto>{

}