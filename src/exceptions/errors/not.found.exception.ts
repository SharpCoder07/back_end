import { HttpStatusCode } from "../../utils/http.status.code";

export class NotFoundException extends Error{
    private status!: number; 
    public name!: string;

    constructor(message?: string, status: number = HttpStatusCode.NOT_FOUND){
        super(message || "Not Found");
        this.status = status;
        this.name = "NotFoundException";
    }
}