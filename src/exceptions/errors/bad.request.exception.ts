export class BadRequestException extends Error{
    private status!: number; 
    public name!: string;

    constructor(message?: string, status: number = 400){
        super(message || "Bad Request");
        this.status = status; 
        this.name = "BadRequestException";
    }
}