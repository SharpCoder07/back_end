import { IsNotEmpty, Validate } from "class-validator";
import { FileValidator } from "../../validators/file.validator";

export class LeadImportDto {

  @IsNotEmpty({ message: "The file field is required" })
  @Validate(FileValidator, { message: "Invalid file format or file missing" })
  file!: Express.Multer.File;
}
