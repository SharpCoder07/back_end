import { ValidationError } from "sequelize";
import {Response} from 'express';

export class ValidationErrorResponse{
    public errors!: object | ValidationError;
    public status_code!: number;
    public message!: string;
    protected res!:Response;
    
    constructor(res:Response, status_code: number = 500, errors: object | ValidationError, message: string = 'Fix the validation errors'){
        this.errors = errors;
        this.status_code = status_code;
        this.message = message;
        this.res = res;
        this.toJsonResponse();
    }

    public toJsonResponse = (): any => {
        
        return this.res.status(this.status_code).json({success: false, data: [], errors: this.customValidationError(this.errors), message: this.message});
    }

    public customValidationError(errors: any | ValidationError): any | ValidationError{
        let response: Array<any> = new Array<any>;

        errors.map((error: {property: any; constraints: any;}) => {
            response.push({field: error.property , message: error.constraints});
        });
        return response;
    }
}