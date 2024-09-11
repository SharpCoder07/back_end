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
    public constructor(private addressService: AddressService) { }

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
            const dtoClass = type === 'billing' ? CreateBillingDto : CreateShippingDto;

            const validationErrors: any[] = await Promise.all(
                data.map(async (record) => {
                    const dtoInstance = Object.assign(new dtoClass(), record);
                    const errors = await validate(dtoInstance);
                    if (errors.length > 0) {
                        return errors.map((err) => ({
                            field: err.property,
                            message: Object.values(err.constraints || {}),
                        }));
                    }
                    return null;
                })
            );
            const filteredErrors = validationErrors.filter((error) => error !== null);
            if (filteredErrors.length > 0) {
                return res.status(HttpStatusCode.UNPROCESSABLE_ENTITY).json({
                    status: false,
                    errors: filteredErrors.flat(),
                });
            }
            const result = await this.addressService.create(type, data);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({
                    status: false,
                    message: `${type} address not found`,
                });
            }

            return res.status(HttpStatusCode.CREATED).json({
                status: true,
                message: 'Address created successfully',
            });
        } catch (error) {
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({
                status: false,
                message: 'Something went wrong',
                error: error.message,
            });
        }
    }

    public async update(req: Request, res: Response) {
        try {
            const type = req.params.type as 'billing' | 'shipping';
            const data: any[] = req.body.data || [];

            // Choose the appropriate DTO based on the type
            const dtoClass = type === 'billing' ? UpdateBillingDto : UpdateShippingDto;

            // Validate all records in parallel
            const validationErrors: any[] = await Promise.all(
                data.map(async (record) => {
                    const dtoInstance = Object.assign(new dtoClass(), record);
                    const errors = await validate(dtoInstance);
                    if (errors.length > 0) {
                        return errors.map(err => ({
                            field: err.property,
                            message: Object.values(err.constraints || {}).join(', '),
                        }));
                    }
                    return null;
                })
            );

            // Filter out null results and flatten the errors
            const filteredErrors = validationErrors.filter((error) => error !== null).flat();
            if (filteredErrors.length > 0) {
                return res.status(HttpStatusCode.UNPROCESSABLE_ENTITY).json({
                    status: false,
                    data: {
                        errors: filteredErrors,
                    },
                });
            }

            // Proceed with the update operation if validation passes
            const result = await this.addressService.update(type, data);
            if (!result) {
                return res.status(HttpStatusCode.NOT_FOUND).json({
                    status: false,
                    data: { message: `${type} address not found` },
                });
            }

            return res.status(HttpStatusCode.OK).json({
                status: true,
                data: {
                    message: 'Address updated successfully',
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
