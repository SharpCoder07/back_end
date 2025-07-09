import { Request, Response } from "express";
import { HttpStatusCode } from "../utils/http.status.code";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { VendorService } from "../services/vendor.service";

export class VendorsController {
    protected vendorService: VendorService
    constructor() {
        this.vendorService = new VendorService();
    }

    public async vendorList(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const { search } = req.query || {};
            const result = await this.vendorService.vendorList(search as string);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "No vendors found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Vendors retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

 }
