import { Request, Response } from "express";
import { AddressService } from "../services/address.service";
import { HttpStatusCode } from "../shared/httpStatusCode";
import { CreateBillingDto } from "../dtos/address/create.billing.dto";
import { CreateShippingDto } from "../dtos/address/create.shipping.dto";
import { UpdateBillingDto } from "../dtos/address/update.billing.dto";
import { UpdateShippingDto } from "../dtos/address/update.shipping.dto";
import { validate } from "class-validator";
import { plainToClass } from "class-transformer";

export class AddressController {
    public constructor(private addressService: AddressService) {}

    public async show(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id, 10);
            const type = req.params.type as 'billing' | 'shipping';

            const result = await this.addressService.show(type, id);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({
                    status: false,
                    data: { message: `${type} address not found` }
                });
            }

            return res.status(HttpStatusCode.OK).json({
                status: true,
                data: {
                    message: 'Address retrieved successfully',
                    address: result
                }
            });
        } catch (error) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({
                status: false,
                data: {
                    message: 'Something went wrong',
                    error: error.message
                }
            });
        }
    }

    public async create(req: Request, res: Response) {
        try {
            const type = req.params.type as 'billing' | 'shipping';
            const data: any[] = req.body.data || [];

            // Initialize the appropriate DTO class based on type
            const dtoClass = type === 'billing' ? CreateBillingDto : CreateShippingDto;

            // Validate each object in the array
            const validationErrors: any[] = [];
            for (const record of data) {
                const dtoInstance = Object.assign(new dtoClass(), record);
                const errors = await validate(dtoInstance);
                if (errors.length > 0) {
                    validationErrors.push({
                        errors: errors.map(err => ({
                            field: err.property,
                            error: err.constraints,
                        })),
                    });
                }
            }

            // Return validation errors if any
            if (validationErrors.length > 0) {
                return res.status(HttpStatusCode.UNPROCESSABLE_ENTITY).json({
                    status: false,
                    data: {
                        errors: validationErrors,
                    },
                });
            }

            // Proceed to creation if validation passes
            const result = await this.addressService.create(type, data);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({
                    status: false,
                    data: { message: `${type} address not found` },
                });
            }

            return res.status(HttpStatusCode.CREATED).json({
                status: true,
                data: {
                    message: 'Address created successfully',
                },
            });
        } catch (error) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({
                status: false,
                data: {
                    message: 'Something went wrong',
                    error: error.message,
                },
            });
        }
    }

    public async update(req: Request, res: Response) {
        try {
            const type = req.params.type as 'billing' | 'shipping';
            const data: UpdateBillingDto | UpdateShippingDto = req.body.data || {};
            const result = await this.addressService.update(type, data);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({
                    status: false,
                    data: { message: `${type} address not found` }
                });
            }
            return res.status(HttpStatusCode.OK).json({
                status: true,
                data: {
                    message: 'Address updated successfully',
                }
            });
        } catch (error) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({
                status: false,
                data: {
                    message: 'Something went wrong',
                    error: error.message
                }
            });
        }
    }

    public async delete(req: Request, res: Response) {
        try {
            const type = req.params.type as 'billing' | 'shipping';
            const id = Number(req.params.id);

            const result = await this.addressService.delete(type, id);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({
                    status: false,
                    data: { message: `${type} address not found` }
                });
            }
            return res.status(HttpStatusCode.OK).json({
                status: true,
                data: {
                    message: 'Address deleted successfully'
                }
            });
        } catch (error) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({
                status: false,
                data: {
                    message: 'Something went wrong',
                    error: error.message
                }
            });
        }
    }
}
