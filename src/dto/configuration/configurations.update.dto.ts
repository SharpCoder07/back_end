import { IsNotEmpty, IsInt  } from "class-validator";
import { CreateConfigurationsDto } from "./configurations.create.dto";

export class UpdateConfigurationsDto extends CreateConfigurationsDto{
    @IsNotEmpty({ message: 'The id field is required.' })
    @IsInt()
    id!: number;

}