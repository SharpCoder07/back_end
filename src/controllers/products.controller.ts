import { Request, Response } from "express";
import { CreateProductDto } from "../dto/product/product.create.dto";
import { UpdateProductDto } from "../dto/product/product.update.dto";
import { HttpStatusCode } from "../utils/http.status.code";
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";
import { ValidationErrorResponse } from "../responses/validation.error.response";
import { SuccessResponse } from "../responses/success.response";
import { ErrorResponse } from "../responses/error.response";
import { ProductService } from "../services/product.service";

export class ProductsController {
    protected productService: ProductService;

    constructor() {
        this.productService = new ProductService();
    }
    public async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const { search = '', limit = '50', offset = '0', sortBy = 'id', sortOrder = 'ASC' } = req.query || {};
            const products = await this.productService.index(search as string, limit ? parseInt(limit as string) : 10, offset ? parseInt(offset as string) : 0, sortBy as string, sortOrder as string);
            if (!products) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Products not found');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, products, 'Products retrieved successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async show(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = parseInt(req.params.id);
            const product = await this.productService.show(id);
            if (!product) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Product not found');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, product, 'Product retrieved successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async create(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const data = req.body.data || {};
            const productDto = plainToClass(CreateProductDto, data);
            const errors = await validate(productDto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const product = await this.productService.create(productDto);
            if (!product) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Product not created');
            }
            return new SuccessResponse(res, HttpStatusCode.CREATED, product, 'Product created successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async update(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse | ValidationErrorResponse> {
        try {
            const id = parseInt(req.params.id);
            const data = req.body.data || {};
            const productDto = plainToClass(UpdateProductDto, {...data, id:id});
            const errors = await validate(productDto);
            if (errors.length > 0) {
                return new ValidationErrorResponse(res, HttpStatusCode.UNPROCESSABLE_ENTITY, errors);
            }
            const product = await this.productService.update(id, {...productDto, id:id});
            if (!product) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Product not found');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, product, 'Product updated successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async delete(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = parseInt(req.params.id);
            const product = await this.productService.delete(id, req.body.data);
            if (!product) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Product not found');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, product, 'Product deleted successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public async getProductsByCategory(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const id = parseInt(req.params.id);
            const products = await this.productService.getProductsByCategory(id);
            if (!products) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'Products not found');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, products, 'Products retrieved successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    public async uploadFile(req:Request, res:Response): Promise<SuccessResponse | ErrorResponse  | any> {
        try {
            if(!req.file) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "File field is required");
            }
            const response = await this.productService.uploadFile(req.file.path, req.body.data || {});
            if(!response) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "File not uploaded");
            }
            return new SuccessResponse(res, HttpStatusCode.CREATED, response, "File uploaded successfully");
        } catch (error:any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    checkSku: (req: Request, res: Response) => Promise<SuccessResponse | ErrorResponse> = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const {sku} = req.params;
            if (!sku) {
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], "Sku is required");
            }
            const result = await this.productService.checkSku(sku);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.OK, [], "Sku already exists");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Sku is available");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    productList: (req: Request, res: Response) => Promise<SuccessResponse | ErrorResponse> = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const result = await this.productService.productList();
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], "No products");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Products retrieved successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    importProducts: (req: Request, res: Response) => Promise<SuccessResponse | ErrorResponse> = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            if(!req.file) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "File field is required");
            }

            const response = await this.productService.importProducts(req.file, req.body.data || {});
            if(!response) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], "Products not imported");
            }
            return new SuccessResponse(res, HttpStatusCode.CREATED, response, "Products imported successfully");
        } catch (error:any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}