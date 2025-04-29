import { CategoryRepository } from "../repositories/category.repository";
import { SystemLogsService } from "./system.logs.services";
import { ACTION } from "../utils/enum.data";
import { BaseService } from "./base.service";
import Category from "../models/category";

export class CategoryService {
    public categoryRepository: CategoryRepository;
    public logsService:SystemLogsService;
    public module = "category";
    constructor() { 
        this.categoryRepository = new CategoryRepository();
        this.logsService = new SystemLogsService();
    } 
    public async index(search: string, limit: number, offset: number, sortBy: string, sortOrder: string, filters: any) {
        try {
            return await this.categoryRepository.findAllWithFilters(search, limit, offset, sortBy, sortOrder, filters);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }
    public async show(id: number) {
        try {
            return await this.categoryRepository.show(id);
        } catch (error: Error | any) {
            throw new Error(error.message);
        }
    }

    public async create(data:any) {
        try {
            return await this.categoryRepository.create(data)
        } catch (error:any) {
           throw new Error(error); 
        }
    }
    public async update(id:number, data:any) {
        try {
            return await this.categoryRepository.update(id, data);
        } catch (error:any) {
            throw new Error(error);
        }
    }

    public async delete(id:number) {
        try {
            return await this.categoryRepository.delete(id);
        } catch (error:any) {
            throw new Error(error);
        }
    }
    public async categoryList() {
        try {
            return await this.categoryRepository.categoryList();
        } catch (error:any) {
            throw new Error(error);
        }
    }
    public async getListByField(searchTerm: string, nameField: string) {
        try {
            const model = Category;
            return await BaseService.getListByField(model, searchTerm, nameField);
        } catch (error:any) {
            throw new Error(error);
        }
    }
}