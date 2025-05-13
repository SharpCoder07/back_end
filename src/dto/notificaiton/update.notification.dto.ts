import { IsNotEmpty, IsNumber } from "class-validator";
import { CreateNotificationDto } from "./create.notification.dto";

export class UpdateNotificationDto extends CreateNotificationDto {
    @IsNumber()
    @IsNotEmpty({message:"id is required"})
    id!:number
}