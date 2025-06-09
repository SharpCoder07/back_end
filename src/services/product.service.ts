import { ProductRepository } from "../repositories/product.repository";
import { SystemLogsService } from "./system.logs.services";
import { ACTION } from "../utils/enum.data";
import { log } from "../config/logger.config";
import { BaseService } from "./base.service";
import Product from "../models/product";

export class ProductService {
    public productRepository: ProductRepository;
    public logsService: SystemLogsService;
    public module = "product";

    constructor() {
        this.productRepository = new ProductRepository();
        this.logsService = new SystemLogsService();
    }

    public async index(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) {
        try {
            return await this.productRepository.findAll(search, limit, offset, sortBy, sortOrder, filters);
        } catch (error: Error | any) {
            log.error("Error in ProductService index method", error);
            throw new Error(error.message);
        }
    }

    public async show(id: number) {
        try {
            return await this.productRepository.show(id);
        } catch (error: Error | any) {
            log.error("Error in ProductService show method", error);
            throw new Error(error.message);
        }
    }

    public async getSku(sku: string) {
        try {
            console.log("sku", sku);
            return await this.productRepository.getSku(sku);
        } catch (error: Error | any) {
            log.error("Error in ProductService getSku method", error);
            throw new Error(error.message);
        }
    }
    public async create(data: any) {
        try {
            const result = await this.productRepository.create(data);
            const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: result.id,
                action: ACTION.CREATE,
                data: JSON.stringify(result) || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: "Product created successfully"
            }

            await this.logsService.create(logData);
            return result;
        } catch (error: Error | any) {
            log.error("Error in ProductService create method", error);
            throw new Error(error.message);
        }
    }

    public async update(id: number, data: any) {
        try {
            const result = await this.productRepository.update(id, data);
            const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: id,
                action: ACTION.UPDATE,
                data: result || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: "Product updated successfully"
            }

            await this.logsService.create(logData);
            return result;
        } catch (error: Error | any) {
            log.error("Error in ProductService update method", error);
            throw new Error(error.message);
        }
    }

    public async delete(id: number, data: any) {
        try {
            const result = await this.productRepository.delete(id);
            const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: id,
                action: ACTION.DELETE,
                data: result || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: "Product deleted successfully"
            }

            await this.logsService.create(logData);
            return result;
        } catch (error: Error | any) {
            log.error("Error in ProductService delete method", error);
            throw new Error(error.message);
        }
    }

    public async getProductsByCategory(id: number) {
        try {
            return await this.productRepository.getProductsByCategory(id);
        } catch (error: Error | any) {
            log.error("Error to get products by category", error);
            throw new Error(error.message);
        }
    }
    public async findByName(name: string) {
        try {
            return await this.productRepository.findByName(name);
        } catch (error: Error | any) {
            log.error("Error to find product by name", error);
            throw new Error(error.message);
        }
    }
    public async uploadFile(filePath: string, data: any) {
        try {
            const result = await this.productRepository.uploadFile(filePath, data);
            const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: data.id,
                action: ACTION.UPLOAD,
                data: result || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: "File uploaded successfully"
            }

            await this.logsService.create(logData);
            return result;
        } catch (error: Error | any) {
            log.error("Error in ProductService uploadFile method", error);
            throw new Error(error.message);
        }
    }

    public async productList(search: any) {
        try {
            return await this.productRepository.productList(search);
        } catch (error: Error | any) {
            log.error("Error in ProductService productList method", error);
            throw new Error(error.message);
        }
    }
    public async importProducts(fileData: any, data: any) {
        try {
            const result = await this.productRepository.importProducts(fileData);
            if (result) {
                for (let product of result) {
                    const logData = {
                        actioned_by: data.user.id,
                        type: this.module,
                        type_id: product.id,
                        action: ACTION.UPLOAD,
                        data: product || {},
                        ip_address: data.ipAddress,
                        user_agent: data.userAgent,
                        message: "Product imported successfully"
                    }
                    await this.logsService.create(logData);
                }
            }
            return result;
        } catch (error: Error | any) {
            log.error("Error in ProductService importProducts method", error);
            throw new Error(error.message);
        }
    }

    public async getListByField(searchTerm: string, field: string) {
        try {
            const model = Product;
            return await BaseService.getListByField(model, searchTerm, field);
        } catch (error: Error | any) {
            log.error("Error in ProductService getListByField method", error);
            throw new Error(error.message);
        }
    }

    public async bulkUpdate(data: any) {
        try {
            const result = await this.productRepository.bulkUpdate(data);
            const logData = {
                actioned_by: data.user.id,
                type: this.module,
                type_id: null,
                action: ACTION.BULK_UPDATE,
                data: result || {},
                ip_address: data.ipAddress,
                user_agent: data.userAgent,
                message: "Products bulk updated successfully"
            }

            await this.logsService.create(logData);
            return result;
        } catch (error: Error | any) {
            log.error("Error in ProductService bulkUpdate method", error);
            throw new Error(error.message);
        }
    }
}