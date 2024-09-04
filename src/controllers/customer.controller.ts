import { CustomerService } from "../services/customer.service";
import { Request, Response } from "express";
import { HttpStatusCode } from "../shared/httpStatusCode";
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";
import { CreateCustomerDto } from "../dtos/customer/customer.create.dto";
import { UpdateCustomerDto } from "../dtos/customer/customer.update.dto";
export class CustomerController {
    constructor(private customerService: CustomerService) { }

    public async index(req: Request, res: Response) {
       try {
        const result = await this.customerService.index();
        res.status(HttpStatusCode.OK).json({ status: true, data: { message: 'Customers retrieved successfully', customer: result } });
       } catch (error) {
        res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, data: { message: 'Something went wrong', error: error.message } });
       }
    }

    public async show(req: Request, res: Response) {
        try {
            const id = parseInt(req.params.id);
            const result = await this.customerService.show(id);
            res.status(HttpStatusCode.OK).json({ status: true, data: { message: 'Customer retrieved successfully', customer: result } });
        } catch (error: Error | any) {
            res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, data: { message: 'Something went wrong', error: error.message } });
        }
    }

    public async create(req: Request, res: Response) {
       try {
        req.body.data.status = "1";
            const data = plainToClass(CreateCustomerDto, req.body.data);
            const errors = await validate(data);

            if (errors.length > 0) {
                return res.status(HttpStatusCode.UNPROCESSABLE_ENTITY).send({
                    status: false,
                    data: {
                        errors: errors.map(err => ({
                            field: err.property,
                            error: err.constraints
                        }))
                    }
                });
            }

       const result = await this.customerService.create(data);
       res.status(HttpStatusCode.CREATED).json({ status: true, data: { message: 'Customer created successfully', customer: result } });
       } catch (error) {
        res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, data: { message: 'Something went wrong', error: error.message } });
       }
    }

    public async update(req: Request, res: Response) {
       try {
        const id = parseInt(req.params.id);
        const data: UpdateCustomerDto = req.body.data;
        const errors = await validate(data);

        if (errors.length > 0) {
            return res.status(HttpStatusCode.UNPROCESSABLE_ENTITY).send({
                status: false,
                data: {
                    errors: errors.map(err => ({
                        field: err.property,
                        error: err.constraints
                    }))
                }
            });
        }
        const result = await this.customerService.update(id,data as any);
        res.status(HttpStatusCode.OK).json({ status: true, data: { message: 'Customer updated successfully', customer: result } });
       } catch (error) {
        res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, data: { message: 'Something went wrong', error: error.message } });
       }
    }   

    public async delete(req: Request, res: Response) {
       try {
        const id = parseInt(req.params.id);
        const result = await this.customerService.delete(id);
        res.status(HttpStatusCode.OK).json({ status: true, data: { message: 'Customer deleted successfully', customer: result } });
       } catch (error) {
        res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({ status: false, data: { message: 'Something went wrong', error: error.message } });
       }
    }
}