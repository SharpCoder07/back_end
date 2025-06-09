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
import { ProductAllowedFields } from "../utils/enum.data";

export class ProductsController {
    protected productService: ProductService;

    constructor() {
        this.productService = new ProductService();
    }
    public async index(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> {
        try {
            const { search = '', limit, offset, sortBy, sortOrder, sku = '', filters } = req.query || {};
            const products = await this.productService.index(search as string, parseInt(limit as string), parseInt(offset as string), sortBy as string, sortOrder as string, filters as any);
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

    /**
     * @swagger
     * /products/sku:
     *   get:
     *     summary: Get product by SKU
     *     tags: [Products]
     *     parameters:
     *       - in: query
     *         name: sku
     *         required: true
     *         description: SKU of the product
     *         schema:
     *           type: string
     *     responses:
     *       200:
     *         description: Product retrieved successfully
     *       404:
     *         description: Product not found
     */
    public getSku = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> =>{
        try {
            const sku = await this.productService.getSku(req.params.sku);

            return new SuccessResponse(res, HttpStatusCode.OK, sku, 'Product retrieved successfully');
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

    productList = async (req: Request, res: Response) : Promise<SuccessResponse | ErrorResponse> => {
        try {
            const search = req?.query?.search || '';
            const result = await this.productService.productList(search as any);
            if (!result) {
                return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], "No products");
            }
            return new SuccessResponse(res, HttpStatusCode.OK, result, "Products retrieved successfully");
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
    importProducts = async(req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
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

    public getListByField = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            const { search = '', field } = req.query;
            if (!ProductAllowedFields.includes(field as string)) {
                throw new Error("Invalid field name");
            }
            const products = await this.productService.getListByField(search as string, field as string);
            return new SuccessResponse(res, HttpStatusCode.OK, products, 'Products retrieved successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }

    public bulkUpdate = async (req: Request, res: Response): Promise<SuccessResponse | ErrorResponse> => {
        try {
            console.log("Bulk update request body:", req.body);
            if (!Array.isArray(req.body?.data?.product_ids) || req.body?.data?.product_ids.length === 0) {
                return new ErrorResponse(res, HttpStatusCode.BAD_REQUEST, [], 'Invalid or empty IDs array');
            }
            const updatedProducts = await this.productService.bulkUpdate(req.body?.data || {});
            if (!updatedProducts) {
                return new ErrorResponse(res, HttpStatusCode.NOT_FOUND, [], 'No products found for the provided IDs');
            }
            return new SuccessResponse(res, HttpStatusCode.OK, updatedProducts, 'Products updated successfully');
        } catch (error: any) {
            return new ErrorResponse(res, HttpStatusCode.INTERNAL_SERVER_ERROR, [], error.message);
        }
    }
}