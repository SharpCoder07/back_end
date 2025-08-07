import { Request, Response } from "express";
import { CustomerService } from "../services/customer.service";
import { HttpStatusCode } from "../utils/http.status.code";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";
import { CreateCustomerDto } from "../dto/customer/customer.create.dto";
import { UpdateCustomerDto } from "../dto/customer/customer.update.dto";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { CreateCustomerProductDto } from "../dto/customer/customer.product.dto";
import { CustomerAllowedFields } from "../utils/enum.data";
import { CustomerImportDto } from "../dto/customer/customer.import.dto";
import { CustomerChangeStatusDto } from "../dto/customer/customer.change.status.dto";

export class CustomerController {
    protected customerService: CustomerService
    constructor() {
        this.customerService = new CustomerService();
    }

    public async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const params = req.query || {};
            const result = await this.customerService.index(params as any);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No customers found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Customers retrieved successfully");

        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async show(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const result = await this.customerService.show(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Customer not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Customer retrieved successfully");

        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async getDetailsById(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const result = await this.customerService.show(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Customer not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Customer details retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async create(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        const data = plainToClass(CreateCustomerDto, (req.body.data || {}));
        const errors = await validate(data);
        if (errors.length > 0) {
            return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
        }
        try {
            const result = await this.customerService.create(data);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Customer not created");
            }
            return new SuccessResponse(res, HttpStatusCode.CREATED, result, "Customer created successfully");

        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async update(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        const id = Number(req.params.id);
        const data = req.body.data || {};
        const dto = plainToClass(UpdateCustomerDto,{...data, id: id});
        const errors = await validate(dto);
        if (errors.length > 0) {
            return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
        }
        try {
            const result = await this.customerService.update(id, dto);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Customer not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Customer updated successfully");

        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async delete(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const result = await this.customerService.delete(id, req.body.data || {});
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Customer not found");
            } else {
                return new SuccessResponse(res, HttpStatusCode.OK, result, "Customer deleted successfully");
            }
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async customerList(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const { search } = req.query || {};
            const result = await this.customerService.customerList(search as string);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No customers found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Customers retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async createCustomerProduct(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const data = req.body.data || {};
            const dto = plainToClass(CreateCustomerProductDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.customerService.createProducts(dto);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Products not created");
            }
            return new SuccessResponse(res, HttpStatusCode.CREATED, result, "Products added successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async showCustomerProduct(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const id = Number(req.params.id);
            const result = await this.customerService.showProduct(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Product not updated");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Product retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async updateCustomerProduct(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const data = req.body.data || {};
            const id = Number(req.params.id);
            const dto = plainToClass(CreateCustomerProductDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.customerService.updateProduct(id, dto);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Product not updated");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Product updated successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public listCustomerProduct = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const id = Number(req.params.id);
            const result = await this.customerService.listCustomerProduct(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No products found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Products retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public fetchValidCustomerProducts = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const id = Number(req.params.id);
            const result = await this.customerService.fetchValidCustomerProducts(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No products found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Products retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public getListByField = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const { search = '', field } = req.query || {};
            if (!CustomerAllowedFields.includes(field as string)) {
                throw new Error("Invalid field name");
            }
            const result = await this.customerService.getListByField(search as string, field as string);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No customers found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Customers retrieved successfully");
        }
        catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public latestPlan = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const id = Number(req.params.id);
            const result = await this.customerService.latestPlan(id);
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Plans retrieved successfully");
        }
        catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public import = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> => {
        try {
            const file = req.file as Express.Multer.File || {};
            const dto = new CustomerImportDto();
            dto.file = req.file as Express.Multer.File;

            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.customerService.import(file, req?.body?.data || {});
            return new SuccessResponse(res, HttpStatusCode.CREATED, result, "Import completed successfully");
        }
        catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public sendEmail = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            req.body.data.type = req?.query?.type
            const id = Number(req.params.id);
            const result = await this.customerService.sendEmail(id, req.body.data || {});
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Email sent successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public changeStatus = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> => {
        try {
            const id = Number(req.params.id);
            const data = req.body.data || {};
            const dto = plainToClass(CustomerChangeStatusDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.customerService.changeStatus(id, data);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Customer not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Customer status changed successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public getCustomerLeads = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const company = req?.params?.company;
            const params = req?.query || {};
            params.company = company
            params.user = req?.user
            const result = await this.customerService.getCustomerLeads(params as any);

            return new SuccessResponse(res, HttpStatusCode.OK, result, "Customer leads retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}
