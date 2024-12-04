import { Request, Response } from "express";
import { AddressService } from "../services/address.service";
import { HttpStatusCode } from "../utils/http.status.code";
import { validate } from 'class-validator';
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { CreateAddressDto } from "../dto/address/create.address.dto";
import { UpdateAddressDto } from "../dto/address/update.address.dto";
import { plainToClass } from "class-transformer";

export class AddressesController {
    protected addressService: AddressService
    public constructor() {
        this.addressService = new AddressService();
    }

    public async show(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const type = req.params.type as 'billing' | 'shipping';

            const result = await this.addressService.show(type, id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, `${type} address not found`);
            }

            return new SuccessResponse(res, HttpStatusCode.OK, result, `${type} address retrieved successfully`);
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async getByCompanyId(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const company_id = Number(req.params.company_id);
            const type = req.params.type as 'billing' | 'shipping';

            const result = await this.addressService.getByCompanyId(type, company_id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, `${type} address not found`);
            }

            return new SuccessResponse(res, HttpStatusCode.OK, result, `${type} address retrieved successfully`);
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async create(req: Request, res: Response) {
        try {
            const type = req.params.type as 'billing' | 'shipping';
            const data = req.body?.data || {};
            if(data.length === 0) {
                return new ErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, [], 'The data array is required in request body');
            }
            const errors = await validate(plainToClass( CreateAddressDto, data));
            console.log("errorrsss", errors)
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.addressService.create(type, data);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], `${type} address not found`);
            }

            return new SuccessResponse(res, HttpStatusCode.CREATED, result, `${type} address created successfully`);
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async update(req: Request, res: Response) {
        try {
            const { type } = req.params as { type: 'billing' | 'shipping' };
            const data: any = req.body.data || {};
            if(data.length === 0) {
                return new ErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, [], 'The data array is required in request body');
            }
            const errors = await validate(plainToClass(UpdateAddressDto, data));
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }

            const result = await this.addressService.update(type, data);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], `${type} address not found`);
            }
            return new SuccessResponse(res, HttpStatusCode.OK, [], `${type.charAt(0).toUpperCase() + type.slice(1)} address updated successfully`);

        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async delete(req: Request, res: Response) {
        try {
            const type = req.params.type as 'billing' | 'shipping';
            const id = Number(req.params.id);

            const result = await this.addressService.delete(type, id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], `${type} address not found`);
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, `${type} address deleted successfully`);
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}
