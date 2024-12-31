import { IsNotEmpty, IsObject } from "class-validator";

export class BaseDto{
  
    public ipAddress: any;

    public userAgent: any;

    public user!: {id: number | string, email: string, iat: number, exp: number};
}