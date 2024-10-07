export class NotFoundException extends Error{
    private status!: number; 
    public name!: string;

    constructor(message?: string, status: number = 404){
        super(message || "Not Found");
        this.status = status;
        this.name = "NotFoundException";
    }
}