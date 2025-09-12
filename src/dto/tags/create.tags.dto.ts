import { IsNotEmpty, MaxLength } from "class-validator";
import { IsUnique } from "../../validators/unique.validator";
import { Tags } from "../../models/tags";

export class CreateTagsDto {
    @IsNotEmpty({ message: "Name is required" })
    @IsUnique(Tags, 'name', 'id', { message: "This name already exists. Please choose another name." })
    @MaxLength(60, { message: "Name can have a maximum of 60 characters" })
    name!: string;
}