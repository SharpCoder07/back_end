import { Request, Response } from "express";
import { CustomerProductService } from "../services/customer.product.service";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { HttpStatusCode } from "../utils/http.status.code";
import { CustomerProductAllowedFields } from "../utils/enum.data";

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
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Customer products not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Customer products fetched successfully");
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
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Customer product not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Customer product deleted successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}