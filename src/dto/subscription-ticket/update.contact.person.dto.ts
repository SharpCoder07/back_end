import { IsNotEmpty } from "class-validator";
import { IsExists } from "../../validators/exists.validator";
import Employee from "../../models/employee";

export class UpdateContactPersonDto {
    @IsNotEmpty({ message: 'The contact person id field is required.' })
    @IsExists(Employee, { message: 'The contact person id is not valid.' })
    contact_person_id!: number
}