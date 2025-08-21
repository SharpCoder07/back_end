import { ErrorResponse } from "../responses/error.response";
import { SuccessResponse } from "../responses/success.response";
import { Request, Response } from "express";
import { HttpStatusCode } from "../utils/http.status.code";
import { CustomerCategoryService } from "../services/customer.category.service";
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { CreateCustomerCategoryDto } from "../dto/customer-category/create.customer.category.dto";
import { UpdateCustomerCategoryDto } from "../dto/customer-category/update.customer.category.dto";
import { log } from "../config/logger.config";
import { CustomerCategoryAllowedFields } from "../utils/enum.data";


export class CustomerCategoriesController {
    public customerCategoryService: CustomerCategoryService;

    constructor() {
        this.customerCategoryService = new CustomerCategoryService();
    }
    public getAll = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const attributes = req.query || {};
            const result = await this.customerCategoryService.getAll(attributes);

            return new SuccessResponse(res, HttpStatusCode.OK, result, "Customer categories retrieved successfully");
        } catch (error: Error | any) {
            log.error("Error retrieving customer categories in CustomerCategoriesController:", error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);

        }
    }

    public show = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const id = Number(req.params.id);
            const result = await this.customerCategoryService.show(id);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Customer category not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Customer category retrieved successfully");
        } catch (error: Error | any) {
            log.error("Error retrieving customer category in CustomerCategoriesController:", error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public create = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> => {
        try {
            const iconFile = req.file as Express.Multer.File;
            const dtoData = {
                ...req.body,
                user: req.user || {}
            };

            // Convert to DTO
            const dto = plainToClass(CreateCustomerCategoryDto, dtoData);
            if (iconFile?.path) {
                const normalizedPath = iconFile.path.replace(/\\/g, '/');
                const relativePath = normalizedPath.includes('uploads')
                    ? normalizedPath.substring(normalizedPath.indexOf('uploads'))
                    : normalizedPath;

                dto.icon = relativePath;
            }
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.customerCategoryService.create(dto);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Customer category not created");
            }
            return new SuccessResponse(res, HttpStatusCode.CREATED, result, "Customer category created successfully");
        } catch (error: Error | any) {
            log.error("Error creating customer category in CustomerCategoriesController:", error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public update = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> => {
        try {
            const iconFile = req.file as Express.Multer.File || {};
            const id = Number(req.params.id);
            const dtoData = {
                ...req.body,
                user: req.user || {}
            };
            const dto = plainToClass(UpdateCustomerCategoryDto, { ...dtoData, id });
            if (iconFile?.path) {
                const normalizedPath = iconFile.path.replace(/\\/g, '/');
                const relativePath = normalizedPath.includes('uploads')
                    ? normalizedPath.substring(normalizedPath.indexOf('uploads'))
                    : normalizedPath;

                dto.icon = relativePath;
            }
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.customerCategoryService.update(id, dto);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Customer category not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Customer category updated successfully");
        } catch (error: Error | any) {
            log.error("Error updating customer category in CustomerCategoriesController:", error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public delete = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const id = Number(req.params.id);
            const result = await this.customerCategoryService.delete(id, req?.body?.data || {});
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Customer category not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Customer category deleted successfully");
        } catch (error: Error | any) {
            log.error("Error deleting customer category in CustomerCategoriesController:", error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public list = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const { search = '' , type = ''} = req.query || {};
            const attributes = { search, type };
            const result = await this.customerCategoryService.list(attributes);

            return new SuccessResponse(res, HttpStatusCode.OK, result, "Customer categories list retrieved successfully");
        } catch (error: Error | any) {
            log.error("Error in fetching customer category list in CustomerCategoriesController:", error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public getListByField = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const { search = '', field } = req.query || {};
            if (!CustomerCategoryAllowedFields.includes(field as string)) {
                throw new Error("Invalid field name");
            }
            const result = await this.customerCategoryService.getListByField(search as string, field as string);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], `Customer ${field} not found`);
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, `${field} list retrieved successfully`);
        } catch (error: any) {
            log.error("Error in fetching customer category list by field in CustomerCategoriesController:", error);
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}