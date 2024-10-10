import { HttpStatusCode } from "../../utils/http.status.code";

export class UnauthorizedRequestException extends Error{
    private status!: number; 
    public name!: string;

    constructor(message?: string, status: number = HttpStatusCode.UNAUTHORIZED){
        super(message || "Unauthorized");
        this.status = status;
        this.name = "UnauthorizedRequestException";
    }
}