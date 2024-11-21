import { ProductRepository } from "../repositories/product.repository";
import { SystemLogsService } from "./system.logs.services";
import { ACTION } from "../utils/enum.data";


export class ProductService {
    public productRepository: ProductRepository;
    public logsService: SystemLogsService;
    public module = "Product";

    constructor() {
        this.productRepository = new ProductRepository();
        this.logsService = new SystemLogsService();
    }

    public async index(search: string, limit: number, offset: number, sortBy: string, sortOrder: string) {
        try {
            return await this.productRepository.table(search, limit, offset, sortBy, sortOrder);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async show(id: number) {
        try {
            return await this.productRepository.show(id);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async create(data: any) {
        try {
            return await this.productRepository.create(data);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async update(id: number, data: any) {
        try {
            return await this.productRepository.update(id, data);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async delete(id: number) {
        try {
            return await this.productRepository.delete(id);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async getProductsByCategory(id: number) {
        try {
            return await this.productRepository.getProductsByCategory(id);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
    public async findByName(name: string) {
        try {
            return await this.productRepository.findByName(name);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
    public async uploadFile(filePath: string, data: any) {
        try {
            return await this.productRepository.uploadFile(filePath, data);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
}