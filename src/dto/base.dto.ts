import { IsNotEmpty, IsObject } from "class-validator";

export class BaseDto{
  
    public ipAddress: any;

    public userAgent: any;

    public userId!: any;
}