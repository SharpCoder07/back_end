import { IsNotEmpty } from "class-validator";
import { IsExists } from "../../validators/exists.validator";
import User from "../../models/user";

export class UpdateCoWorkerDto {
    @IsNotEmpty({ message: "Co-worker ID is required" })
    @IsExists(User, { message: "Co-worker ID is not valid" })
    coworker_id!: number;
}