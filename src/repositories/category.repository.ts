import Category from "../models/category";
import { BaseRepository } from "./base.repository";
import { log } from "../config/logger.config";

export class CategoryRepository extends BaseRepository<Category> {
    async findAll(): Promise<Category | any> {
        return await Category.findAll();
    }

    public async show(id: number): Promise<Category | any> {
        try {
            const category = Category.findByPk(id);
            if (!category) {
                return false;
            }
            return category;

        } catch (error: any) {
            log.error("Error to fetch data from category by id", error);
            throw new Error(error);
        }
    }
    public async create(data: any): Promise<Category | any> {
        try {
            const category = await Category.create(data);
            if (!category) {
                return false;
            }
            return category;
        } catch (error: any) {
            log.error("Error to create category", error);
            throw new Error(error);
        }
    }
    public async update(id: number, data: any): Promise<Category | any> {
        try {
            const category = await Category.findByPk(id);
            if (!category) {
                return false;
            }
            return await Category.update(data, { where: { id: id } });
        } catch (error: any) {
            log.error("Error to update category", error);
            throw new Error(error);
        }
    }
    public async delete(id: number): Promise<Category | any> {
        try {
            const category = await Category.findByPk(id);
            if (!category) {
                return false;
            }
            return await Category.destroy({ where: { id: id } });

        } catch (error: any) {
            log.error("Error to delete category", error)
            throw new Error(error);
        }
    }
    public async categoryList(): Promise<Category | any> {
        try {
            const category = await Category.findAll({ attributes: ['id', 'name'], where: { status: 'active' } });
            if (!category) {
                return false;
            }
            return category;
        } catch (error: any) {
            log.error("Error to fetch data from category by id", error);
            throw new Error(error);
        }
    }
}