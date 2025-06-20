import { Request, Response } from "express";
import { CustomerProductService } from "../services/customer.product.service";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { HttpStatusCode } from "../utils/http.status.code";
import { CustomerProductAllowedFields } from "../utils/enum.data";
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { ChangeCustomerOrderStageDto } from "../dto/customer-product/change.stage.dto";

export class CustomerProductsController {
    private customerProductService: CustomerProductService;

    constructor() {
        this.customerProductService = new CustomerProductService();
    }
    public index = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const params = req.query || {};
            const result = await this.customerProductService.getAll(params as any);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Customer orders not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Customer orders fetched successfully");
        } catch (error: any) {

        }
    }
    public getListByField = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const { search = '', field } = req.query || {};
            if (!CustomerProductAllowedFields.includes(field as string)) {
                throw new Error("Invalid field name");
            }
            const result = await this.customerProductService.getListByField(search as string, field as string);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], `Customer ${field} not found`);
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, `${field} list retrieved successfully`);
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public delete = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const { id } = req.params;
            const result = await this.customerProductService.delete(id, req.body.data || {});
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Customer order not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Customer order deleted successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public changeStage = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse | any> => {
        try {
            const { id, field } = req.params;
            const data = req.body.data || {};
             if (field !== "stage") {
                return new ErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, [], "Invalid field");
            }
            const dto = plainToClass(ChangeCustomerOrderStageDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.customerProductService.changeStage(Number(id), field, req.body.data || {});
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Customer order not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Stage changed successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}