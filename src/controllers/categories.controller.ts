import { Request, Response } from "express";
import { CategoryService } from "../services/category.service";
import { HttpStatusCode } from "../utils/http.status.code";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { plainToClass } from "class-transformer";
import { CreateCategoryDto } from "../dto/category/category.create.dto";
import { UpdateCategoryDto } from "../dto/category/category.update.dto";
import { validate } from "class-validator";
import { CategoryAllowedFields } from "../utils/enum.data";


export class CategoriesController {
    public categoryService: CategoryService
    constructor() {
        this.categoryService = new CategoryService();
    }

    public async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const { search, limit, offset, sortBy, sortOrder, filters } = req.query || {};
            const categories = await this.categoryService.index(search as string, Number(limit as string), Number(offset as string), sortBy as string, sortOrder as string, filters as any);
            if (!categories) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Categories not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, categories, "Categories retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, 'Something went wrong');
        }
    }
    public async show(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = Number(req.params.id);
            const category = await this.categoryService.show(id);
            if (!category) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Category not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, category, "Category retrieved successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, 'Something went wrong');
        }
    }

    public async create(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const data = req.body.data || {};
            const dto = plainToClass(CreateCategoryDto, data);
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.categoryService.create(dto);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Category not created");
            }
            return new SuccessResponse(res, HttpStatusCode.CREATED, result, "Category created successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async update(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const data = req.body.data || {};
            const id = Number(req.params.id);
            const dto = plainToClass(UpdateCategoryDto, { ...data, id });
            const errors = await validate(dto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const result = await this.categoryService.update(id, dto);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Category not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Category updated successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async delete(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const result = await this.categoryService.delete(Number(req.params.id));
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Category not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Category deleted successfully");
        } catch (error: Error | any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public categoryList: (req: Request, res: Response) => Promise<SuccessResponse | ErrorResponse> = async (req: Request, res: Response) => {
        try {
            const categories = await this.categoryService.categoryList();
            if (!categories) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Categories not found");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, categories, "Categories retrieved successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public getListByField = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | any> => {
        try {
            const { search= '', field } = req.query || {};
            if (!CategoryAllowedFields.includes(field as string)) {
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], "Invalid field for search");
            }
            if (!search) {
            const categories = await this.categoryService.getListByField(search as string, field as string);
            return new SuccessResponse(res, HttpStatusCode.OK, categories, "Categories retrieved successfully");
            }
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}