import { Request, Response } from "express";
import { AddressService } from "../services/address.service";
import { HttpStatusCode } from "../shared/httpStatusCode";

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
            const data = req.body.data;

            const result = await this.addressService.create(type, data);
            return res.status(HttpStatusCode.CREATED).json({
                status: true,
                data: {
                    message: 'Address created successfully',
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

    public async update(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id, 10);
            const type = req.params.type as 'billing' | 'shipping';
            const data = req.body.data;

            const result = await this.addressService.update(type, id, data);
            return res.status(HttpStatusCode.OK).json({
                status: true,
                data: {
                    message: 'Address updated successfully',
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

    public async delete(req: Request, res: Response) {
        try {
            const type = req.params.type as 'billing' | 'shipping';
            const id = Number(req.params.id);

            const result = await this.addressService.delete(type, id);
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
