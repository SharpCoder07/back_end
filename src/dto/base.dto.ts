import { Type } from "class-transformer";
import { IsNotEmpty, ValidateNested } from "class-validator";
import { IsArrayOrObjectValidator } from "../validators/array.object.validator";

export class BaseDto{

    @ValidateNested()
    @Type(() => Object) 
    data!: object | any[];

    public ipAddress: any;

    public userAgent: any;

    public user!: {id: number | string, email: string, iat: number, exp: number};
}