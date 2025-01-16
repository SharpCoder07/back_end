import { HttpStatusCode } from "../../utils/http.status.code";

export class ForbiddenRequestException extends Error{
    private status!: number; 
    public name!: string;

    constructor(message?: string, status: number = HttpStatusCode.FORBIDDEN){
        super(message || "Forbidden");
        this.status = status;
        this.name = "ForbiddenRequestException";
    }
}