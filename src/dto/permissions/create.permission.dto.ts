import { IsNotEmpty } from "class-validator";

export class CreatePermissionDto{
    @IsNotEmpty({ message: 'Please select the name' })
    name!: string;

    @IsNotEmpty({ message: 'Please select the module' })
    module_id!: number;
}