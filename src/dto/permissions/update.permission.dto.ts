import { BaseDto } from "../base.dto";
import { IsIn, IsNotEmpty } from "class-validator";
import { PERMISSIONS } from "../../utils/enum.data";

export class UpdatePermissionDto extends BaseDto{
    @IsNotEmpty({ message: 'Please select the name' })
    @IsIn(Object.values(PERMISSIONS), {
        message: `Permission must be one of: ${Object.values(PERMISSIONS).join(', ')}`,
    })
    name!: string;

    @IsNotEmpty({ message: 'Please select the module' })
    module!: string;
}