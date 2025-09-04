import { IsIn, IsNotEmpty, MaxLength } from "class-validator";
import { IsExists } from "../../validators/exists.validator";
import { Tags } from "../../models/tags";
import { MODULES } from "../../utils/enum.data";

export class CreateEntityTagsDto{
    @IsNotEmpty({message: 'Tag Id is required'})
    @IsExists(Tags, {message: 'Tag Id does not exist'})
    tag_id!: number;

    @IsNotEmpty({message: 'Entity Id is required'})
    entity_id!: number;

    @IsNotEmpty({message: 'Entity Type is required'})
    @MaxLength(50, {message: 'Entity Type can be maximum 50 characters long'})
    @IsIn(MODULES, {message: 'Entity Type must be one of the following values: ' + MODULES.join(', ')})
    entity_type!: string;

}