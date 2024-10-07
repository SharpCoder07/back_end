import {Response} from 'express';

export class SuccessResponse{
    protected statusCode!:number;
    protected message!:string;
    protected data!:object | any;
    protected res!: Response;

    constructor(res: Response, statusCode: number, data: object | any = [], message: string ){
        this.statusCode = statusCode;
        this.data = data
        this.message = message
        this.res = res;
        this.toJsonResponse();
    }

    public toJsonResponse = (): any => {
        return this.res.status(this.statusCode).json({success: true, data: this.data, message: this.message});
    }
}
