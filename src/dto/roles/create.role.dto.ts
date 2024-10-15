import { IsNotEmpty, IsString, Length } from "class-validator";

export class CreateRoleDto{
    label?: string;    
    
    @IsString({message: 'Please enter the valid role name'})
    @IsNotEmpty({ message: 'Please enter the role name' })
    name?: string;
}
