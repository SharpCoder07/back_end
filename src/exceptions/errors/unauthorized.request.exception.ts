export class UnauthorizedRequestException extends Error{
    private status!: number; 
    public name!: string;

    constructor(message?: string, status: number = 401){
        super(message || "Unauthorized");
        this.status = status;
        this.name = "UnauthorizedRequestException";
    }
}