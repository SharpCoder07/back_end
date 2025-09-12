import { IsIn, IsNotEmpty, IsOptional } from "class-validator";
import { MODULES } from "../../utils/enum.data";

export class ListEntityTagsDto {
    @IsNotEmpty({ message: "Entity type is required" })
    @IsIn(MODULES, { message: `Entity type must be one of the following: ${MODULES.join(', ')}` })
    entity_type!: string;

    @IsOptional()
    entity_id?: number;
}