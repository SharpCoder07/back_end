import {Response} from 'express';

export class ErrorResponse{
    protected statusCode!:number;
    protected message!:string;
    protected data!:object | any;
    protected res!: Response;

    constructor(res: Response, statusCode: number, data: object | any = [], message: string = "Some error please try again later!"){
        this.statusCode = statusCode;
        this.data = data
        this.message = message
        this.res = res;
        this.toJsonResponse();
    }

    public toJsonResponse = (): any => {
        return this.res.status(this.statusCode).json({success: false, data: this.data, message: this.message});
    }
    
}