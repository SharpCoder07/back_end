import { Http } from "winston/lib/winston/transports";
import { HttpStatusCode } from "../../utils/http.status.code";

export class BadRequestException extends Error{
    private status!: number; 
    public name!: string;

    constructor(message?: string, status: number = HttpStatusCode.BAD_REQUEST){
        super(message || "Bad Request");
        this.status = status; 
        this.name = "BadRequestException";
    }
}