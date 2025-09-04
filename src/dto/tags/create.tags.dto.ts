import { IsNotEmpty, MaxLength } from "class-validator";

export class CreateTagsDto {
    @IsNotEmpty({ message: "Name is required" })
    @MaxLength(60, { message: "Name can have a maximum of 60 characters" })
    name!: string;
}